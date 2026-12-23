import { describe, expect, it } from "vitest";
import { hasErrors, validateLogin } from "@/lib/validation";

describe("validateLogin", () => {
  it("requires both fields", () => {
    const errors = validateLogin({ email: "   ", password: "" });

    expect(errors.email).toBe("Enter your email.");
    expect(errors.password).toBe("Enter your password.");
    expect(hasErrors(errors)).toBe(true);
  });

  it("rejects an invalid email", () => {
    const errors = validateLogin({ email: "not-an-email", password: "secret" });

    expect(errors.email).toBe("Enter a valid email.");
    expect(errors.password).toBeUndefined();
  });

  it("accepts a valid email and a non-empty password", () => {
    const errors = validateLogin({ email: "ada@example.com", password: "secret" });

    expect(hasErrors(errors)).toBe(false);
  });
});
