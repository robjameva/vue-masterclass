<script setup lang="ts">
import AppErrorPage from '@/components/AppError/AppErrorPage.vue'

// REV Use this pattern to handle errors in a catch-all route
// Set the error state to trigger the error page
// This is typically done when a route is not found or an error occurs
// Passing a custom error message and code to be displayed on the error page
useErrorStore().setError({ error: 'Page not found', customCode: 404 });
</script>

<template>
  <AppErrorPage />
</template>
