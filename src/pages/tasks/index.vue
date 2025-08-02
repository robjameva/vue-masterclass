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
  const { data, error, status } = await tasksWithProjectsQuery

  if (error) useErrorStore().setError({ error, customCode: status })

  tasks.value = data;
};

await getTasks();
</script>
