"use client";

import { FormEvent, useEffect, useState } from "react";
import { Mascot } from "@/components/mascot";
import { getMascotState, type FocusedField } from "@/lib/mascot-state";
import { submitLogin } from "@/lib/submit-login";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { hasErrors, validateLogin, type FieldErrors } from "@/lib/validation";

export default function LoginPage() {
  const reducedMotion = usePrefersReducedMotion();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [focusedField, setFocusedField] = useState<FocusedField>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (!shaking) {
      return;
    }

    const timeout = window.setTimeout(() => {
      setShaking(false);
    }, 600);

    return () => {
      window.clearTimeout(timeout);
    };
  }, [shaking]);

  const mascotState = getMascotState({
    focusedField,
    passwordVisible,
    hasError: hasErrors(errors),
    isSubmitting,
    shaking: shaking && !reducedMotion,
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    const nextErrors = validateLogin({ email, password });
    setErrors(nextErrors);
    setStatus("");

    if (hasErrors(nextErrors)) {
      if (!reducedMotion) {
        setShakeKey((key) => key + 1);
        setShaking(true);
      }
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitLogin({ email, password });
      setErrors(result.errors);
      if (result.ok) {
        setStatus("Submitted. A login service is not connected yet.");
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-dvh items-center justify-center bg-[radial-gradient(ellipse_at_top,#ffe4f0,transparent_58%),radial-gradient(ellipse_at_bottom_right,#e5d6fb,transparent_46%),radial-gradient(ellipse_at_bottom_left,#fdeccf,transparent_34%),#f7f2fb] px-4 py-6">
      <div className="flex w-full max-w-sm flex-col items-center gap-2 sm:gap-3">
        <Mascot
          state={mascotState}
          reducedMotion={reducedMotion}
          shakeKey={shakeKey}
          onShakeEnd={() => setShaking(false)}
        />
        <div className="w-full rounded-3xl border border-white/80 bg-white/92 p-5 shadow-[0_18px_50px_rgba(92,62,128,0.12)] sm:p-8">
          <form aria-labelledby="login-title" noValidate onSubmit={handleSubmit}>
            <h1 id="login-title" className="text-2xl font-semibold tracking-tight text-[#2c2438]">
              Log in
            </h1>
            <p className="mt-1 text-sm text-[#6d6478]">Use your email and password.</p>
            <div className="mt-5">
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-[#3f3650]">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                spellCheck={false}
                value={email}
                disabled={isSubmitting}
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? "email-error" : undefined}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setStatus("");
                  setErrors((current) => ({ ...current, email: undefined }));
                }}
                onFocus={() => setFocusedField("email")}
                onBlur={() => {
                  setFocusedField((current) => (current === "email" ? null : current));
                }}
                className="h-12 w-full rounded-xl border border-[#e4dced] bg-white px-3 text-base text-[#2c2438] outline-none placeholder:text-[#a397b3] focus:border-[#7c5cbf] focus:ring-2 focus:ring-[#7c5cbf]"
              />
              {errors.email ? (
                <p id="email-error" role="alert" className="mt-1.5 text-sm text-[#9f1239]">
                  {errors.email}
                </p>
              ) : null}
            </div>
            <div
              className="mt-4"
              onFocus={() => setFocusedField("password")}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  setFocusedField((current) => (current === "password" ? null : current));
                }
              }}
            >
              <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-[#3f3650]">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={passwordVisible ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  disabled={isSubmitting}
                  aria-invalid={errors.password ? true : undefined}
                  aria-describedby={errors.password ? "password-error" : undefined}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setStatus("");
                    setErrors((current) => ({ ...current, password: undefined }));
                  }}
                  className="h-12 w-full rounded-xl border border-[#e4dced] bg-white px-3 pr-20 text-base text-[#2c2438] outline-none placeholder:text-[#a397b3] focus:border-[#7c5cbf] focus:ring-2 focus:ring-[#7c5cbf]"
                />
                <button
                  type="button"
                  aria-pressed={passwordVisible}
                  aria-label={passwordVisible ? "Hide password" : "Show password"}
                  onMouseDown={(event) => {
                    event.preventDefault();
                  }}
                  onClick={() => setPasswordVisible((visible) => !visible)}
                  className="absolute top-1/2 right-1 flex h-10 min-w-14 -translate-y-1/2 items-center justify-center rounded-lg px-2.5 text-sm font-medium text-[#6846b0] hover:bg-[#f4edfb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cbf]"
                >
                  {passwordVisible ? "Hide" : "Show"}
                </button>
              </div>
              {errors.password ? (
                <p id="password-error" role="alert" className="mt-1.5 text-sm text-[#9f1239]">
                  {errors.password}
                </p>
              ) : null}
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
              className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#6846b0] text-base font-medium text-white hover:bg-[#5c3d9e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6846b0] disabled:cursor-not-allowed disabled:bg-[#5c458f]"
            >
              {isSubmitting ? (
                <>
                  <span
                    aria-hidden="true"
                    className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white motion-reduce:animate-none"
                  />
                  Logging in…
                </>
              ) : (
                "Log in"
              )}
            </button>
            {status ? (
              <p role="status" className="mt-3 text-center text-sm text-[#5c5470]">
                {status}
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </main>
  );
}
