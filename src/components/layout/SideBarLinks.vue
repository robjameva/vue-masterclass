<script setup lang="ts">
import { menuKey } from '@/utils/injectionKeys';
import type { MenuInjectionOptions } from '@/utils/injectionKeys';


interface LinkProp {
  title: string;
  to?: string;
  icon: string;
}

defineProps<{
  links: LinkProp[];
}>();

const emit = defineEmits<{
  (e: 'actionClicked', action: string): void;
}>();

const emitActionClicked = (linkTitle: string) => {
  emit('actionClicked', linkTitle);
};

const { menuOpen } = inject(menuKey) as MenuInjectionOptions
</script>

<template>
  <div>
    <template v-for="link in links" :key="link.title">
      <RouterLink v-if="link.to" :to="link.to" exact-active-class="text-primary bg-muted" class="nav-link"
        :class="{ 'justify-center': !menuOpen, 'justify-normal': menuOpen }">
        <iconify-icon :icon="link.icon"></iconify-icon>
        <span class="text-nowrap" :class="{ 'hidden': !menuOpen, 'block': menuOpen }">{{ link.title }}</span>
      </RouterLink>
      <div v-else class="nav-link" cursor="pointer" @click="emitActionClicked(link.title)"
        :class="{ 'justify-center': !menuOpen, 'justify-normal': menuOpen }">
        <iconify-icon :icon="link.icon"></iconify-icon>
        <span class="text-nowrap" :class="{ 'hidden': !menuOpen, 'block': menuOpen }">{{ link.title }}</span>
      </div>
    </template>
  </div>
</template>

<style scoped>
@reference '@/index.css';

.nav-link {
  @apply flex items-center gap-3 px-4 py-2 mx-2 transition-colors rounded-lg hover:text-primary text-muted-foreground
}
</style>
