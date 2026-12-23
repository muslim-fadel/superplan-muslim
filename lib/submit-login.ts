import { hasErrors, validateLogin, type LoginInput } from "@/lib/validation";

export type LoginSubmitResult = {
  ok: boolean;
  errors: ReturnType<typeof validateLogin>;
};

const SUBMIT_DELAY_MS = 700;

export async function submitLogin(input: LoginInput): Promise<LoginSubmitResult> {
  // CONNECT AUTHENTICATION BACKEND HERE.
  // This is the only function that should send login credentials.
  const errors = validateLogin(input);
  if (hasErrors(errors)) {
    return { ok: false, errors };
  }

  await new Promise<void>((resolve) => {
    setTimeout(resolve, SUBMIT_DELAY_MS);
  });

  return { ok: true, errors: {} };
}
