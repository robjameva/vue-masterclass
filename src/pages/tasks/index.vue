<template>
  <DataTable v-if="tasks" :columns="columnsWithCollabs" :data="tasks" />
</template>

<script lang="ts" setup>
import { columns } from '@/utils/tableColumns/tasksColumns';
const { tasks } = storeToRefs(useTasksStore());
const { getTasks } = useTasksStore();
usePageStore().pageData.title = 'Tasks Page';

await getTasks();

const { getGroupedCollabs, groupedCollabs } = useCollabs();
getGroupedCollabs(tasks.value ?? []);
const columnsWithCollabs = columns(groupedCollabs);

useMeta({
  title: 'Tasks',
  meta: [
    {
      name: 'description',
      content: 'Tasks page - view and manage your tasks'
    }
  ]
});
</script>
