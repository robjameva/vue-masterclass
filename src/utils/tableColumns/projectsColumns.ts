import { RouterLink } from "vue-router";
import type { ColumnDef } from "@tanstack/vue-table";
import type { Projects } from "../supaQueries";
import type { GroupedCollabs } from "@/types/GroupedCollabs";
import Avatar from "@/components/ui/avatar/Avatar.vue";
import AvatarImage from "@/components/ui/avatar/AvatarImage.vue";
import AvatarFallback from "@/components/ui/avatar/AvatarFallback.vue";
import AppInPlaceEditToggle from "@/components/AppInPlaceEdit/AppInPlaceEditToggle.vue";

export const columns = (collabs: Ref<GroupedCollabs>): ColumnDef<Projects[0]>[] => [
  {
    accessorKey: 'name',
    header: () => h('div', { class: 'text-left' }, 'Project Name'),
    cell: ({ row }) => {
      return h(
        RouterLink,
        {
          to: `/projects/${row.original.slug}`,
          class: 'text-left font-medium hover:bg-muted block w-full'
        },
        () => row.getValue('name')
      )
    },
  },
  {
    accessorKey: 'status',
    header: () => h('div', { class: 'text-left' }, 'Status'),
    cell: ({ row }) => {
      return h(
        'div',
        { class: 'text-left font-medium' },
        h(AppInPlaceEditToggle, { modelValue: row.original.status, readonly: true })
      )
    },
  },
  {
    accessorKey: 'collaborators',
    header: () => h('div', { class: 'text-left' }, 'Collaborators'),
    cell: ({ row }) => {
      return h(
        'div',
        { class: 'text-left font-medium flex h-20 items-center' },
        collabs.value[row.original.id] ? (
          collabs.value[row.original.id].map(collab => {
            return h(RouterLink, {
              to: `/users/${collab.username}`,
            }, () => h(
              Avatar,
              { class: 'hover:scale-110 transition-transform' },
              () => h(AvatarImage, { src: collab.avatar_url || "" },
              )
            ))
          })
        ) : row.original.collaborators.map(() => {
          return h(
            Avatar,
            { class: 'animate-pulse' },
            () => h(AvatarFallback) // Fallback for missing avatars
          )
        })
      )
    }
  },
]
