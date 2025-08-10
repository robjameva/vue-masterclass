<script setup lang="ts">

const errorStore = useErrorStore();

// REV this acts as a global error handler
// Registers a hook to be called when an error propagating from a descendant component has been captured.
onErrorCaptured((error) => {
  errorStore.setError({ error });
});

onMounted(async () => {
  useAuthStore().trackAuthChanges();
});

</script>
<!-- REV Need to use suspense with <RouterView> -->
<template>
  <AuthLayout>
    <AppErrorPage v-if="errorStore.activeError" />

    <RouterView v-else v-slot="{ Component, route }">
      <Suspense v-if="Component" :timeout="0">
        <template #default>
          <Component :is="Component" :key="route.name" />
        </template>
        <template #fallback>
          <span>Loading...</span>
        </template>
      </Suspense>
    </RouterView>
  </AuthLayout>
</template>
