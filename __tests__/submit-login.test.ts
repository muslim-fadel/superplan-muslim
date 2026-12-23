import { afterEach, describe, expect, it, vi } from "vitest";
import { submitLogin } from "@/lib/submit-login";

describe("submitLogin", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("returns field errors and does not wait when input is invalid", async () => {
    vi.useFakeTimers();
    const pending = submitLogin({ email: "nope", password: "" });
    const result = await pending;

    expect(result.ok).toBe(false);
    expect(result.errors.email).toBe("Enter a valid email.");
    expect(result.errors.password).toBe("Enter your password.");
  });

  it("completes valid input without checking a stored account", async () => {
    vi.useFakeTimers();
    const pending = submitLogin({ email: "ada@example.com", password: "anything" });

    await vi.advanceTimersByTimeAsync(700);

    await expect(pending).resolves.toEqual({ ok: true, errors: {} });
  });
});
