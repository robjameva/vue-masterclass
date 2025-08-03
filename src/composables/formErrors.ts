import type { LoginForm } from "@/types/AuthForm";
import type { AuthError } from "@supabase/supabase-js";

type FormErrors<T> = {
  [K in keyof T]: string[];
}

export const useFormErrors = () => {
  const serverError = ref('');
  const realtimeErrors = ref<FormErrors<LoginForm>>();

  const handleServerError = (error: AuthError) => {
    serverError.value = error.message == 'Invalid login credentials'
      ? 'Invalid email or password. Please try again.'
      : error.message;
  };

  const handleLoginForm = async (formData: LoginForm) => {
    const { validateEmail, validatePassword } = await import('@/utils/formValidations');

    realtimeErrors.value = {
      email: [],
      password: []
    }

    const emailErrors = validateEmail(formData.email);
    if (emailErrors.length) realtimeErrors.value.email = emailErrors;

    const passwordErrors = validatePassword(formData.password);
    if (passwordErrors.length) realtimeErrors.value.password = passwordErrors;
  };

  return {
    serverError,
    handleServerError,
    realtimeErrors,
    handleLoginForm,
  };
}
