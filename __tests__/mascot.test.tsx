import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Mascot } from "@/components/mascot";

describe("Mascot", () => {
  it("renders a decorative inline svg", () => {
    const { container } = render(<Mascot state="idle" />);
    const root = container.querySelector("[data-state]");
    const svg = container.querySelector("svg");

    expect(root).toHaveAttribute("aria-hidden", "true");
    expect(root).toHaveAttribute("data-state", "idle");
    expect(root).toHaveAttribute("data-reduced-motion", "false");
    expect(svg).not.toBeNull();
    expect(container.querySelector("img")).toBeNull();
    expect(svg?.innerHTML).not.toContain("<image");
  });

  it("renders still when reduced motion is requested", () => {
    const { container } = render(<Mascot state="submitting" reducedMotion />);
    const root = container.querySelector("[data-state]");

    expect(root).toHaveAttribute("data-state", "submitting");
    expect(root).toHaveAttribute("data-reduced-motion", "true");
    expect(root?.className).toContain("mascot-still");
  });
});
