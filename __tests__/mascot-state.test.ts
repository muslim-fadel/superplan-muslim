import { describe, expect, it } from "vitest";
import { getMascotState } from "@/lib/mascot-state";

const base = {
  focusedField: null,
  passwordVisible: false,
  hasError: false,
  isSubmitting: false,
  shaking: false,
} as const;

describe("getMascotState", () => {
  it("idles when the form is untouched", () => {
    expect(getMascotState(base)).toBe("idle");
  });

  it("looks toward the email field when email is focused", () => {
    expect(getMascotState({ ...base, focusedField: "email" })).toBe("look-email");
  });

  it("covers its eyes when the password is focused and hidden", () => {
    expect(getMascotState({ ...base, focusedField: "password" })).toBe("cover");
  });

  it("peeks when the focused password is visible", () => {
    expect(
      getMascotState({
        ...base,
        focusedField: "password",
        passwordVisible: true,
      }),
    ).toBe("peek");
  });

  it("shakes on a validation error when no field is active", () => {
    expect(getMascotState({ ...base, hasError: true })).toBe("error");
    expect(getMascotState({ ...base, shaking: true, focusedField: "email" })).toBe("error");
  });

  it("swings the trunk while submitting", () => {
    expect(
      getMascotState({
        ...base,
        isSubmitting: true,
        hasError: true,
        focusedField: "password",
      }),
    ).toBe("submitting");
  });
});
