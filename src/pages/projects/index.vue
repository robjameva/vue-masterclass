<template>
  <DataTable v-if="projects" :columns="columns" :data="projects" />
</template>

<script lang="ts" setup>
import { projectsQuery } from '@/utils/supaQueries.ts';
import { columns } from '@/utils/tableColumns/projectsColumns.ts';
import type { Projects } from '@/utils/supaQueries.ts';

usePageStore().pageData.title = 'Projects Page';

const projects = ref<Projects | null>(null);
const getProjects = async () => {
  const { data, error, status } = await projectsQuery

  if (error) useErrorStore().setError({ error, customCode: status })

  projects.value = data || [];
};

// REV need to await the async function to ensure data is fetched before rendering
await getProjects();
</script>
