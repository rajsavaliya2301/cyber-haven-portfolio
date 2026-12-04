import { describe, it, expect, vi } from "vitest";
import { render, screen, act } from "@testing-library/react";

const kill = vi.fn();
let onUpdate: (self: { progress: number }) => void;
vi.mock("@/hooks/useActiveSection", () => ({ useActiveSection: () => "projects" }));
vi.mock("gsap/ScrollTrigger", () => ({
  ScrollTrigger: {
    create: (v: { onUpdate: typeof onUpdate }) => {
      onUpdate = v.onUpdate;
      return { kill };
    },
  },
}));

import Navbar from "./Navbar";

describe("Navbar", () => {
  it("marks the active section link", () => {
    render(<Navbar />);
    expect(screen.getByRole("link", { name: /projects/i }).getAttribute("aria-current")).toBe("true");
    expect(screen.getByRole("link", { name: /home/i }).getAttribute("aria-current")).toBeNull();
  });

  it("drives the progress bar and kills the trigger on unmount", () => {
    const { container, unmount } = render(<Navbar />);
    act(() => onUpdate({ progress: 0.5 }));
    expect((container.querySelector('[aria-hidden="true"]') as HTMLElement).style.transform).toBe("scaleX(0.5)");
    kill.mockClear(); // the first test's render also created a trigger
    unmount();
    expect(kill).toHaveBeenCalled();
  });
});
