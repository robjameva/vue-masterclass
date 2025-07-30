<template>
  <DataTable v-if="tasks" :columns="columns" :data="tasks" />
</template>

<script lang="ts" setup>
import { tasksWithProjectsQuery } from '@/utils/supaQueries';
import { columns } from '@/utils/tableColumns/tasksColumns';
import type { TaskWithProject } from '@/utils/supaQueries';

usePageStore().pageData.title = 'Tasks Page';

const tasks = ref<TaskWithProject | null>(null);
const getTasks = async () => {
  const { data, error } = await tasksWithProjectsQuery

  if (error) {
    console.error('Error fetching tasks:', error);
  }

  tasks.value = data;
};

await getTasks();
</script>
