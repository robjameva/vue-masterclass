<script setup lang="ts">
// imports
import { login } from '@/utils/supaAuth';
import { watchDebounced } from '@vueuse/core';

// setup composables
const router = useRouter();
const { serverError, handleServerError, realtimeErrors, handleLoginForm } = useFormErrors();

// local state
const formData = reactive({
  email: '',
  password: '',
});

// vue apis
watchDebounced(formData, () => {
  handleLoginForm(formData);
}, { debounce: 1000, deep: true });

// component logic
const signIn = async () => {
  const { error } = await login(formData)

  if (!error) return router.push('/');

  handleServerError(error);

}
</script>

<template>
  <div class="mx-auto flex w-full justify-center items-center p-10 text-center -mt-20 min-h-[90vh]">
    <Card class="max-w-sm w-full mx-auto">
      <CardHeader>
        <CardTitle class="text-2xl"> Login </CardTitle>
        <CardDescription> Login to your account </CardDescription>
      </CardHeader>
      <CardContent>
        <div class="flex flex-col gap-4 mb-4 justify-center items-center">
          <Button variant="outline" class="w-full"> Register with Google </Button>
          <Separator label="Or" />
        </div>

        <form class="grid gap-4" @submit.prevent="signIn">
          <div class="grid gap-2">
            <Label id="email" class="text-left">Email</Label>
            <Input type="email" placeholder="johndoe19@example.com" required v-model="formData.email"
              :class="{ 'border-red-500': serverError }" />
            <ul v-if="realtimeErrors?.email.length" class="text-small text-left text-red-500">
              <li class="list-none" v-for="error in realtimeErrors.email" :key="error">{{ error }}</li>
            </ul>
          </div>
          <div class="grid gap-2">
            <div class="flex items-center">
              <Label id="password">Password</Label>
              <a href="#" class="inline-block ml-auto text-xs underline"> Forgot your password? </a>
            </div>
            <Input id="password" type="password" autocomplete required v-model="formData.password"
              :class="{ 'border-red-500': serverError }" />
            <ul v-if="realtimeErrors?.password.length" class="text-small text-left text-red-500">
              <li class="list-none" v-for="error in realtimeErrors.password" :key="error">{{ error }}</li>
            </ul>
          </div>
          <ul v-if="serverError" class="text-small text-left text-red-500">
            <li class="list-none">{{ serverError }}</li>
          </ul>
          <Button type="submit" class="w-full"> Login </Button>
        </form>
        <div class="mt-4 text-sm text-center">
          Don't have an account?
          <RouterLink to="/register" class="underline"> Register </RouterLink>
        </div>
      </CardContent>
    </Card>
  </div>
</template>
