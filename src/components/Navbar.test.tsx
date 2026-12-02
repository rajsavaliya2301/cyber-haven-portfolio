import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";

vi.mock("@/hooks/useActiveSection", () => ({ useActiveSection: () => "projects" }));
vi.mock("gsap/ScrollTrigger", () => ({ ScrollTrigger: { create: () => ({ kill: vi.fn() }) } }));

import Navbar from "./Navbar";

describe("Navbar", () => {
  it("marks the active section link", () => {
    render(<Navbar />);
    expect(screen.getByRole("link", { name: /projects/i }).getAttribute("aria-current")).toBe("true");
    expect(screen.getByRole("link", { name: /home/i }).getAttribute("aria-current")).toBeNull();
  });
});
