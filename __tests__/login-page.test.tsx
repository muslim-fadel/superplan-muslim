import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import LoginPage from "@/app/login/page";
import { submitLogin } from "@/lib/submit-login";

vi.mock("@/lib/submit-login", () => ({
  submitLogin: vi.fn(() => new Promise(() => {})),
}));

function mockReducedMotion(matches: boolean) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    configurable: true,
    value: (query: string) => ({
      matches,
      media: query,
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    }),
  });
}

describe("LoginPage", () => {
  beforeEach(() => {
    vi.mocked(submitLogin).mockClear();
    vi.mocked(submitLogin).mockImplementation(() => new Promise(() => {}));
    mockReducedMotion(false);
  });

  it("shows an error for each empty field and does not submit", async () => {
    const user = userEvent.setup();
    render(<LoginPage />);

    await user.click(screen.getByRole("button", { name: "Log in" }));

    expect(screen.getByText("Enter your email.")).toHaveAttribute("role", "alert");
    expect(screen.getByText("Enter your password.")).toHaveAttribute("role", "alert");
    expect(submitLogin).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Log in" })).toBeEnabled();
  });

  it("shows an email error and does not submit an invalid email", async () => {
    const user = userEvent.setup();
    render(<LoginPage />);

    await user.type(screen.getByLabelText("Email"), "not-an-email");
    await user.type(screen.getByLabelText("Password"), "secret");
    await user.click(screen.getByRole("button", { name: "Log in" }));

    expect(screen.getByText("Enter a valid email.")).toBeInTheDocument();
    expect(screen.queryByText("Enter your password.")).not.toBeInTheDocument();
    expect(submitLogin).not.toHaveBeenCalled();
  });

  it("disables the button and shows a loading state while submitting", async () => {
    const user = userEvent.setup();
    render(<LoginPage />);

    await user.type(screen.getByLabelText("Email"), "ada@example.com");
    await user.type(screen.getByLabelText("Password"), "secret");
    await user.click(screen.getByRole("button", { name: "Log in" }));

    expect(screen.getByRole("button", { name: "Logging in…" })).toBeDisabled();
    expect(submitLogin).toHaveBeenCalledWith({
      email: "ada@example.com",
      password: "secret",
    });
    expect(document.querySelector("[data-state]")).toHaveAttribute("data-state", "submitting");
  });

  it("toggles password visibility", async () => {
    const user = userEvent.setup();
    render(<LoginPage />);
    const password = screen.getByLabelText("Password");

    expect(password).toHaveAttribute("type", "password");

    await user.click(screen.getByRole("button", { name: "Show password" }));

    expect(password).toHaveAttribute("type", "text");
    expect(screen.getByRole("button", { name: "Hide password" })).toHaveAttribute("aria-pressed", "true");

    await user.click(screen.getByRole("button", { name: "Hide password" }));

    expect(password).toHaveAttribute("type", "password");
  });

  it("moves the mascot with focus, password visibility, and errors", async () => {
    const user = userEvent.setup();
    render(<LoginPage />);
    const mascot = () => document.querySelector("[data-state]");

    expect(mascot()).toHaveAttribute("data-state", "idle");

    await user.click(screen.getByLabelText("Email"));
    expect(mascot()).toHaveAttribute("data-state", "look-email");

    await user.click(screen.getByLabelText("Password"));
    expect(mascot()).toHaveAttribute("data-state", "cover");

    await user.click(screen.getByRole("button", { name: "Show password" }));
    expect(mascot()).toHaveAttribute("data-state", "peek");

    await user.click(screen.getByRole("button", { name: "Log in" }));
    expect(screen.getByText("Enter your email.")).toBeInTheDocument();
    expect(mascot()).toHaveAttribute("data-state", "error");
  });

  it("renders the mascot still when reduced motion is requested", () => {
    mockReducedMotion(true);
    render(<LoginPage />);

    expect(document.querySelector("[data-state]")).toHaveAttribute("data-reduced-motion", "true");
    expect(document.querySelector("[data-state]")?.className).toContain("mascot-still");
  });
});
