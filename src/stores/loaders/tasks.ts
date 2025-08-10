import { deleteTaskQuery, taskQuery, tasksWithProjectsQuery, updateTaskQuery } from "@/utils/supaQueries";
import { useMemoize } from "@vueuse/core";
import type { Task, TasksWithProject } from "@/utils/supaQueries";


export const useTasksStore = defineStore('tasks-store', () => {
  const tasks = ref<TasksWithProject | null>(null);
  const task = ref<Task | null>(null);
  const loadtasks = useMemoize(async (key: string) => await tasksWithProjectsQuery);
  const loadTask = useMemoize(async (slug: string) => await taskQuery(slug));


  interface ValidateCacheParams {
    ref: typeof tasks | typeof task
    query: typeof tasksWithProjectsQuery | typeof taskQuery
    key: string
    loaderFn: typeof loadtasks | typeof loadTask
  }

  const validateCache = ({
    ref,
    query,
    key,
    loaderFn
  }: ValidateCacheParams) => {
    if (ref.value) {
      const finalQuery = typeof query === 'function' ? query(key) : query

      finalQuery.then(({ data, error }) => {  // Use .then() instead of await
        if (JSON.stringify(ref.value) === JSON.stringify(data)) {
          return true
        } else {
          loaderFn.delete(key)
          if (!error && data) ref.value = data
          return false
        }
      })
    }
  }

  const getTasks = async () => {
    tasks.value = null;

    const { data, error, status } = await loadtasks('tasks')

    if (error) useErrorStore().setError({ error, customCode: status })

    if (data) tasks.value = data

    validateCache({
      ref: tasks,
      query: tasksWithProjectsQuery,
      key: 'key',
      loaderFn: loadtasks
    })
  }

  const getTask = async (id: string) => {
    task.value = null;

    const { data, error, status } = await loadTask(id)

    if (error) useErrorStore().setError({ error, customCode: status })

    if (data) task.value = data

    validateCache({
      ref: task,
      query: taskQuery,
      key: id,
      loaderFn: loadTask
    })
  }

  const updateTask = async () => {
    if (!task.value) return;

    const { projects, id, ...taskProperties } = task.value;

    const { error, status } = await updateTaskQuery(taskProperties, task.value.id);

    if (error) useErrorStore().setError({ error, customCode: status });
  }

  const deleteTask = async () => {
    if (!task.value) return;

    const { error, status } = await deleteTaskQuery(task.value.id);

    if (error) useErrorStore().setError({ error, customCode: status });
  }

  return {
    tasks,
    task,
    getTasks,
    getTask,
    deleteTask,
    updateTask
  }
})

// REV Enables HMR for the store
if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useTasksStore, import.meta.hot))
}
