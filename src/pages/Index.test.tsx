import { describe, it, expect, vi, afterEach } from "vitest";
import { render, waitFor } from "@testing-library/react";

// the real ScrollTrigger leaves a 250ms sync interval running past jsdom teardown
vi.mock("gsap/ScrollTrigger", () => ({ ScrollTrigger: { create: () => ({ kill() {} }) } }));

import Index from "./Index";

const realMatchMedia = window.matchMedia;

afterEach(() => {
  window.matchMedia = realMatchMedia;
  vi.restoreAllMocks();
});

describe("Index", () => {
  it("skips the navbar slide-in under reduced motion", async () => {
    // framer-motion asks for "(prefers-reduced-motion)", our helpers for "(prefers-reduced-motion: reduce)"
    window.matchMedia = ((q: string) => ({
      ...realMatchMedia(q),
      matches: q === "(prefers-reduced-motion)" || q === "(prefers-reduced-motion: reduce)",
    })) as typeof window.matchMedia;
    // framer-motion's dev-only notice that it saw reduced motion
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const { container } = render(<Index />);
    // the slide-in runs 0.6s; reduced motion must land at rest within a few frames
    await waitFor(() => expect(container.querySelector("nav")!.style.transform).toBe("none"), { timeout: 300 });
    expect(warn).toHaveBeenCalledWith(expect.stringContaining("Reduced Motion"));
  });
});
