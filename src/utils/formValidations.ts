export const validateEmail = (email: string): Array<string> => {
  const errors = [];
  const trimmedEmail = email.trim();
  if (trimmedEmail.length === 0) return [];

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmedEmail)) {
    errors.push('Invalid email format.');
  }

  return errors;
}

export const validatePassword = (password: string): Array<string> => {
  const errors = [];
  if (!password) return [];

  if (password.length < 6) {
    errors.push('Password must be at least 6 characters long.');
  }
  return errors;
}
