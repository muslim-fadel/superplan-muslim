export type MascotState =
  | "idle"
  | "look-email"
  | "cover"
  | "peek"
  | "error"
  | "submitting";

export type FocusedField = "email" | "password" | null;

export function getMascotState(input: {
  focusedField: FocusedField;
  passwordVisible: boolean;
  hasError: boolean;
  isSubmitting: boolean;
  shaking: boolean;
}): MascotState {
  if (input.isSubmitting) {
    return "submitting";
  }

  if (input.shaking) {
    return "error";
  }

  if (input.focusedField === "password") {
    return input.passwordVisible ? "peek" : "cover";
  }

  if (input.focusedField === "email") {
    return "look-email";
  }

  if (input.hasError) {
    return "error";
  }

  return "idle";
}
