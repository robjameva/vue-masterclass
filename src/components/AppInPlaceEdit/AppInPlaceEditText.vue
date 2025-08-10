<!-- REV @blur & @keyup.enter used to emit the updated value -->
<template>
  <input type="text"
    class="w-full bg-transparent focus:outline-none focus:border-none focus:bg-gray-800 focus:rounded-md p-1"
    v-model="value" @blur="$emit('commit')" @keyup.enter="($event.target as HTMLInputElement).blur()" />
</template>

<script setup lang="ts">
// REV define model lets you create a v-model binding from child to parent
// see the v-model usage in src/pages/projects/[slug].vue
const value = defineModel<string | null>()

defineEmits(['commit'])

</script>

<style scoped></style>
