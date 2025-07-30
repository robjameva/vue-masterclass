<script setup lang="ts">
</script>
<!-- REV Need to use suspense with <RouterView> -->
<template>
  <AuthLayout>
    <RouterView v-slot="{ Component, route }">
      <Suspense v-if="Component">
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
