export const usePageStore = defineStore('page-store', () => {

  const pageData = ref({
    title: '',
  })


  return {
    pageData
  }
})

// REV Enables HMR for the store
if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(usePageStore, import.meta.hot))
}
