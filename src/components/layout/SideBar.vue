<script setup lang="ts">
import { menuKey } from '@/utils/injectionKeys';
import { useWindowSize } from '@vueuse/core';
import type { MenuInjectionOptions } from '@/utils/injectionKeys';

defineEmits(['taskClicked', 'projectClicked']);

const { menuOpen, toggleMenu } = inject(menuKey) as MenuInjectionOptions
const { width } = useWindowSize();

// REV
// `watch` requires you to explicitly specify the reactive data sources it should observe.
// This can be a single ref, a reactive object, a computed property, a getter function,
// or an array of any of these.

// `watchEffect` automatically tracks all reactive properties accessed synchronously
// within its callback function. You do not need to explicitly declare dependencies.

// Use watch when:
// You need to perform a side effect only when specific, explicitly defined reactive data changes.
// You need access to both the new and old values of the watched data.
// You want to control the initial execution behavior (e.g., only run on change, or immediately).

// Use watchEffect when:
// You want to automatically react to any reactive data used within a block of code.
// You need the effect to run immediately upon setup.
// You don't need access to the previous values of the reactive data.

// This will run on initial render and whenever the width changes
// watchEffect will automatically track the `width` reactive property
watchEffect(() => {
  if (width.value < 1024) {
    menuOpen.value = false;
  } else {
    menuOpen.value = true;
  }
});

const links = [
  { title: 'Dashboard', to: '/', icon: 'lucide:house' },
  { title: 'Projects', to: '/projects', icon: 'lucide:building-2' },
  { title: 'My Tasks', to: '/tasks', icon: 'lucide:badge-check' }
];

const accountLinks = [
  { title: 'Profile', to: '/profile', icon: 'lucide:user' },
  { title: 'Settings', to: '/settings', icon: 'lucide:settings' },
  { title: 'Sign out', icon: 'lucide:log-out' }
];

const router = useRouter()
// REV notice the dynamic import
// This is needed because this sidebar component is used
// in the AuthLayout.vue directly, not in the router view
// So on page load, we need to ensure the auth store is ready
const handleActionClicked = async (linkTitle: string) => {
  if (linkTitle == 'Sign out') {
    const { logOut } = await import('@/utils/supaAuth');
    const isLoggedOut = await logOut();

    if (isLoggedOut) {
      router.push('/login');
    }
  }
};
</script>

<template>
  <aside class="flex flex-col h-screen gap-2 border-r fixed bg-muted/40 transition-[width]"
    :class="{ 'w-24': !menuOpen, 'w-52': menuOpen }">
    <div class="flex h-16 items-center border-b px-2 lg:px-4 shrink-0 gap-1 justify-between">
      <Button @click="toggleMenu" variant="outline" size="icon" class="w-8 h-8">
        <iconify-icon icon="lucide:menu"></iconify-icon>
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Button variant="outline" size="icon" class="w-8 h-8">
            <iconify-icon icon="lucide:plus"></iconify-icon>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem @click="$emit('taskClicked')">Task</DropdownMenuItem>
          <DropdownMenuItem @click="$emit('projectClicked')">Project</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>

    <nav class="flex flex-col gap-2 justify-between h-full relative">
      <div>
        <SideBarLinks :links="links" />
      </div>

      <div class="border-y text-center bg-background py-3">
        <SideBarLinks :links="accountLinks" @actionClicked="handleActionClicked" />
      </div>
    </nav>
  </aside>
</template>
