<template>
  <div>
    <h1>Welcome to the Home Page</h1>
    <p>This is the main content of the home page.</p>
    <p>Use the link above to navigate between pages.</p>
  </div>
</template>

<script lang="ts" setup>

usePageStore().pageData.title = 'Home Page';
</script>
