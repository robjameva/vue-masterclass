<template>
  <div>
    <h1>Project: {{ projectSlug }}</h1>
  </div>
</template>

<script lang="ts" setup>
import { useRoute } from 'vue-router';

const route = useRoute();
const projectSlug = (route.params as { slug?: string }).slug;
</script>
