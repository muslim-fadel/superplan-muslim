export type LoginInput = {
  email: string;
  password: string;
};

export type FieldErrors = {
  email?: string;
  password?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLogin(input: LoginInput): FieldErrors {
  const errors: FieldErrors = {};
  const email = input.email.trim();

  if (email.length === 0) {
    errors.email = "Enter your email.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Enter a valid email.";
  }

  if (input.password.length === 0) {
    errors.password = "Enter your password.";
  }

  return errors;
}

export function hasErrors(errors: FieldErrors): boolean {
  return Boolean(errors.email || errors.password);
}
