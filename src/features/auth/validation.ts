export interface LoginFormErrors { username?: string; password?: string }
export function validateLogin(username: string, password: string): LoginFormErrors {
  const errors: LoginFormErrors = {};
  const trimmed = username.trim();
  if (!trimmed) errors.username = 'Please enter your username.';
  else if (trimmed.length < 3) errors.username = 'Username must be at least 3 characters.';
  if (!password) errors.password = 'Please enter your password.';
  else if (password.length < 4) errors.password = 'Password must be at least 4 characters.';
  return errors;
}
