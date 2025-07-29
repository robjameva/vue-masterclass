<template>
  <DataTable v-if="projects" :columns="columns" :data="projects" />
</template>

<script lang="ts" setup>
import { supabase } from '@/lib/supabaseClient';
import { h, ref } from 'vue';
import DataTable from '@/components/ui/data-table/DataTable.vue';
import type { Tables } from '../../../database/types.ts';
import type { ColumnDef } from '@tanstack/vue-table';
import { RouterLink } from 'vue-router';

const projects = ref<Tables<'projects'>[] | null>(null);

(async () => {
  const { data, error } = await supabase
    .from('projects')
    .select('*');

  if (error) {
    console.error('Error fetching projects:', error);
  } else {
    projects.value = data || [];
  }
})();

const columns: ColumnDef<Tables<'projects'>>[] = [
  {
    accessorKey: 'name',
    header: () => h('div', { class: 'text-left' }, 'Project Name'),
    cell: ({ row }) => h(RouterLink, { to: `/projects/${row.original.slug}`, class: 'text-left font-medium hover:bg-muted block w-full' }, () => row.getValue('name')),
  },
  {
    accessorKey: 'status',
    header: () => h('div', { class: 'text-left' }, 'Status'),
    cell: ({ row }) => h('div', { class: 'text-left font-medium' }, row.getValue('status')),
  },
  {
    accessorKey: 'collaborators',
    header: () => h('div', { class: 'text-left' }, 'Collaborators'),
    cell: ({ row }) => h('div', { class: 'text-left font-medium' }, JSON.stringify(row.getValue('collaborators'))),
  },
]

</script>
