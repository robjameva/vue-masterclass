<script setup lang="ts">
// imports
import { profileQuery } from '@/utils/supaQueries';
import type { Tables } from 'database/types';

// global state
usePageStore().pageData.title = '';

// composables
const { username } = useRoute('/users/[username]').params;

// local state
const profile = ref<Tables<'profiles'> | null>(null);

const getProfile = async () => {
  const { data, error, status } = await profileQuery(
    {
      column: 'username',
      value: username
    });

  if (error) useErrorStore().setError({ error, customCode: status })

  profile.value = data;
};

await getProfile();
</script>

<template>
  <div v-if="profile" class="mx-auto mb-10 flex w-full flex-col items-center justify-center py-10 text-center">
    <div class="flex flex-col items-center justify-center pb-4">
      <Avatar class="size-32">
        <AvatarImage :src="profile.avatar_url || ''" alt="@radix-vue" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>

      <p class="mt-2 text-gray-500">{{ profile.username }}</p>
      <h1 class="mt-5 text-4xl font-bold">{{ profile.full_name }}</h1>
      <p class="mt-2 text-sm">{{ profile.bio }}</p>
    </div>
    <Button>Edit profile</Button>
  </div>
</template>

<style scoped>
@reference '@/index.css';
</style>
