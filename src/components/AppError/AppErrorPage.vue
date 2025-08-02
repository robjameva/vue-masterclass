<script setup lang="ts">
const router = useRouter();
const errorStore = useErrorStore();
const error = ref(errorStore.activeError);
const message = ref('');
const customCode = ref(0);
const details = ref('');
const code = ref('');
const hint = ref('');
const statusCode = ref(0);


if (error.value && ('code' in error.value)) {
  message.value = error.value.message;
  details.value = error.value.details;
  code.value = error.value.code;
  hint.value = error.value.hint;
  statusCode.value = error.value.statusCode ?? 0;
}

if (error.value && !('code' in error.value)) {
  message.value = error.value.message;
  customCode.value = error.value.customCode ?? 0;
}

// REV this returns the correct component based on the environment
// Can be used to load different components for development and production
const ErrorTemplate = import.meta.env.DEV
  ? defineAsyncComponent(() => import('./AppErrorDevSection.vue'))
  : defineAsyncComponent(() => import('./AppErrorProdSection.vue'));

router.afterEach(() => {
  errorStore.clearError();
})
</script>

<!-- REV shorthand props -->
<!-- TODO Learn how to apply :deep tailwind styles - See lesson #67 -->
<template>
  <section class="mx-auto flex justify-center items-center flex-1 p-10 text-center -mt-20 min-h-[90vh]">
    <ErrorTemplate :message :customCode :details :code :hint :statusCode :isCustomError="errorStore.isCustomError" />
  </section>
</template>
