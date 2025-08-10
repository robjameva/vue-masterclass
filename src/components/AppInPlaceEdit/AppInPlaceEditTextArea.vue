<template>
  <textarea class="w-full bg-transparent focus:outline-none focus:border-none focus:bg-gray-800 focus:rounded-md p-1"
    v-model="value" @blur="$emit('commit')" />
</template>

<script setup lang="ts">

const value = defineModel<string | null>()

defineEmits(['commit'])

</script>

<style scoped></style>
