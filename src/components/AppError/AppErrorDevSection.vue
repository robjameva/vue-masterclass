<script setup lang="ts">
defineProps<{
  message: string;
  customCode: number;
  details: string;
  code: string;
  hint: string | null;
  statusCode: number;
}>();
</script>

<template>
  <div>
    <iconify-icon icon="lucide:triangle-alert" class="text-7xl text-destructive" />
    <h1 class="font-extrabold text-7xl text-secondary my-2">{{ customCode || code }}</h1>
    <h1 class="font-extrabold text-7xl text-secondary my-2" v-if="statusCode">{{ statusCode }}</h1>
    <p class="text-3xl font-extrabold text-primary my-2">{{ message }}</p>
    <p class="text-3xl font-extrabold text-primary my-2" v-if="hint">{{ hint }}</p>
    <p class="text-lg text-muted-foreground my-2" v-if="details">{{ details }}</p>
    <div class="flex flex-col items-center justify-center gap-5 mt-6 font-light">
      <p class="text-lg text-muted-foreground my-2">You'll find lots to explore on the home page.</p>
      <RouterLink to="/">
        <Button class="max-w-36"> Back to homepage </Button>
      </RouterLink>
    </div>
  </div>
</template>
