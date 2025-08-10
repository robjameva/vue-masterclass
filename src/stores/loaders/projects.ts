import { projectQuery, projectsQuery, updateProjectQuery } from "@/utils/supaQueries";
import { useMemoize } from "@vueuse/core";
import type { Project, Projects } from "@/utils/supaQueries";

// REV useMemoize is used to cache the projectsQuery function
// This prevents unnecessary re-fetching of data when the store is accessed multiple times

export const useProjectsStore = defineStore('projects-store', () => {
  const projects = ref<Projects | null>(null);
  const project = ref<Project | null>(null);
  const loadProjects = useMemoize(async (key: string) => await projectsQuery);
  const loadProject = useMemoize(async (slug: string) => await projectQuery(slug));


  interface ValidateCacheParams {
    ref: typeof projects | typeof project
    query: typeof projectsQuery | typeof projectQuery
    key: string
    loaderFn: typeof loadProjects | typeof loadProject
  }

  const validateCache = ({
    ref,
    query,
    key,
    loaderFn
  }: ValidateCacheParams) => {
    if (ref.value) {
      const finalQuery = typeof query === 'function' ? query(key) : query

      finalQuery.then(({ data, error }) => {
        if (JSON.stringify(ref.value) === JSON.stringify(data)) {
          // No changes detected
          return
        } else {
          // Changes detected delete the cached data
          // Update state with new data
          // REV you must pass the key defined on line 27 to delete the cached data
          // This ensures that the next call to loadProjects will fetch fresh data
          loaderFn.delete(key)
          if (!error && data) ref.value = data
        }
      })
    }
  }

  const getProjects = async () => {
    // REV Reset projects before fetching new data
    // This enables watching the projectsQuery for changes
    projects.value = null;

    const { data, error, status } = await loadProjects('projects')

    if (error) useErrorStore().setError({ error, customCode: status })

    if (data) projects.value = data

    validateCache({
      ref: projects,
      query: projectsQuery,
      key: 'projects',
      loaderFn: loadProjects
    })
  }

  const getProject = async (slug: string) => {
    project.value = null;

    const { data, error, status } = await loadProject(slug)

    if (error) useErrorStore().setError({ error, customCode: status })

    if (data) project.value = data

    validateCache({
      ref: project,
      query: projectQuery,
      key: slug,
      loaderFn: loadProject
    })
  }

  const updateProject = async () => {
    if (!project.value) return;

    const { tasks, id, ...projectProperties } = project.value;

    const { error, status } = await updateProjectQuery(projectProperties, project.value.id);

    if (error) useErrorStore().setError({ error, customCode: status });
  }

  return {
    projects,
    project,
    getProjects,
    getProject,
    updateProject
  }
})

// REV Enables HMR for the store
if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useProjectsStore, import.meta.hot))
}
