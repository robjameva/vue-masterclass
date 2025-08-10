<template>
  <div class="flex flex-col justify-center items-center">
    <Table v-if="task">
      <TableRow>
        <TableHead> Name </TableHead>
        <TableCell>
          <AppInPlaceEditText v-model="task.name" @commit="updateTask" />
        </TableCell>
      </TableRow>
      <TableRow>
        <TableHead> Description </TableHead>
        <TableCell>
          <AppInPlaceEditTextArea v-model="task.description" @commit="updateTask" />
        </TableCell>
      </TableRow>
      <TableRow>
        <TableHead> Project </TableHead>
        <TableCell>
          <RouterLink :to="`/projects/${task.projects?.slug}`" class="text-primary hover:underline">
            {{ task.projects?.name }}
          </RouterLink>
        </TableCell>
      </TableRow>
      <TableRow>
        <TableHead> Status </TableHead>
        <TableCell>
          <AppInPlaceEditToggle v-model="task.status" @commit="updateTask" />
        </TableCell>
      </TableRow>
      <TableRow>
        <TableHead> Collaborators </TableHead>
        <TableCell>
          <div class="flex">
            <Avatar class="-mr-4 border border-primary hover:scale-110 transition-transform"
              v-for="collaborator in collabs" :key="collaborator.id">
              <RouterLink class="w-full h-full flex items-center justify-center"
                :to="`/users/${collaborator.username}`">
                <AvatarImage :src="collaborator.avatar_url || ''" :alt="collaborator.username" />
                <AvatarFallback> </AvatarFallback>
              </RouterLink>
            </Avatar>
          </div>
        </TableCell>
      </TableRow>
      <TableRow class="hover:bg-transparent">
        <TableHead class="align-top pt-4"> Comments </TableHead>

        <TableCell>
          Comments cards goes in here..

          <div class="flex flex-col justify-between p-3 bg-muted my-2 rounded-md">
            <textarea placeholder="Add your comment.."
              class="w-full max-w-full overflow-y-auto prose-sm prose border rounded dark:prose-invert hover:border-muted bg-background border-muted p-3">
          </textarea>
            <div class="flex justify-between mt-3">
              <Button> Comment </Button>
              <div class="flex gap-4">
                <button variant="ghost" @click.prevent>
                  <iconify-icon icon="lucide:paperclip"></iconify-icon>
                  <span class="sr-only">Attach file</span>
                </button>
                <button variant="ghost" @click.prevent>
                  <iconify-icon icon="lucide:image-up"></iconify-icon>

                  <span class="sr-only">Upload image</span>
                </button>
              </div>
            </div>
          </div>
        </TableCell>
      </TableRow>
    </Table>

    <Button @click="handleDeleteTask" variant="destructive" class="self-end mt-3 w-full max-w-40">
      <Transition name="scale" mode="out-in">
        <iconify-icon v-if="isDeleting" icon="lucide:loader-circle" class="animate-spin"></iconify-icon>
        <iconify-icon v-else icon="lucide:trash-2"></iconify-icon>
      </Transition>
      Delete Task
    </Button>
  </div>
</template>

<script setup lang="ts">
const { id } = useRoute('/tasks/[id]').params;
const { getProfilesByIds, collabs } = useCollabs();
const { task } = storeToRefs(useTasksStore())
const { getTask, updateTask, deleteTask } = useTasksStore();

const router = useRouter()
const isDeleting = ref(false);

await getTask(id);

// REV this is a key takeaway - don't await this call
// Let it resolve in the background
// This allows the task to be displayed immediately while collaborators are fetched
// If you await it, the task will not be displayed until the collaborators are fetched
// Also, note how we get the collabs ref from the useCollabs composable
// and not as a return value from getProfilesByIds

// This is a no-no
// const collabs = await getProfilesByIds(task.value?.collaborators || []);

// This is the correct way
getProfilesByIds(task.value?.collaborators || []);

// Watch for changes in the task name to update the page title
watch(
  () => task.value?.name,
  () => {
    usePageStore().pageData.title = `Task: ${task.value?.name || ''}`;
  }
)

const handleDeleteTask = async () => {

  isDeleting.value = true;
  await deleteTask();
  isDeleting.value = false;

  router.push('/tasks');
}
</script>
