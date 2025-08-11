<template>
  <DataTable v-if="projects" :columns="columnsWithCollabs" :data="projects" />
</template>

<script lang="ts" setup>
// imports
import { columns } from '@/utils/tableColumns/projectsColumns.ts';

// global state
usePageStore().pageData.title = 'Projects';

const projectsStore = useProjectsStore();
const { projects } = storeToRefs(projectsStore);
const { getProjects } = projectsStore;

// local state
await getProjects();

// REV Import composable
const { getGroupedCollabs, groupedCollabs } = useCollabs();
// await is optional - I have a fallback component
getGroupedCollabs(projects.value ?? []);
// use the composable state
const columnsWithCollabs = columns(groupedCollabs);

useMeta({
  title: 'Projects',
  meta: [
    {
      name: 'description',
      content: 'Projects page - view and manage your projects'
    }
  ]
});
</script>
