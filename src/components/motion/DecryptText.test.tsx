import { describe, it, expect, vi, afterEach, beforeEach } from "vitest";
import { render, screen, act } from "@testing-library/react";
import { DecryptText } from "./DecryptText";

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("DecryptText reduced motion", () => {
  it("renders final text immediately under reduced motion", () => {
    vi.spyOn(window, "matchMedia").mockImplementation(
      (q) => ({ matches: true, media: q, addEventListener() {}, removeEventListener() {} }) as unknown as MediaQueryList,
    );
    render(<DecryptText text="Projects" as="h2" />);
    expect(screen.getByRole("heading", { name: "Projects" })).toHaveTextContent("Projects");
  });
});

describe("DecryptText animated", () => {
  let trigger: (isIntersecting: boolean) => void;
  const disconnect = vi.fn();
  let now = 0;
  let frame: FrameRequestCallback | null = null;
  const cancel = vi.fn();

  beforeEach(() => {
    disconnect.mockClear();
    cancel.mockClear();
    now = 0;
    frame = null;
    class FakeIO {
      constructor(cb: (e: IntersectionObserverEntry[]) => void) {
        trigger = (isIntersecting) => cb([{ isIntersecting } as IntersectionObserverEntry]);
      }
      observe() {}
      unobserve() {}
      disconnect = disconnect;
    }
    vi.stubGlobal("IntersectionObserver", FakeIO);
    vi.spyOn(performance, "now").mockImplementation(() => now);
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
      frame = cb;
      return 1;
    });
    vi.stubGlobal("cancelAnimationFrame", cancel);
  });

  const step = (t: number) => {
    now = t;
    act(() => frame?.(t));
  };

  it("starts scrambled, keeps real aria-label, ends on exact text", () => {
    render(<DecryptText text="Projects" as="h2" />);
    const h = screen.getByRole("heading", { name: "Projects" });
    expect(h.textContent).not.toBe("Projects");
    act(() => trigger(true));
    step(300);
    expect(h.textContent).toHaveLength(8);
    step(600);
    expect(h).toHaveTextContent("Projects");
  });

  it("ignores non-intersecting entries", () => {
    render(<DecryptText text="Projects" />);
    act(() => trigger(false));
    expect(frame).toBeNull();
  });

  it("cleans up observer and rAF on unmount", () => {
    const { unmount } = render(<DecryptText text="Projects" />);
    act(() => trigger(true));
    unmount();
    expect(disconnect).toHaveBeenCalled();
    expect(cancel).toHaveBeenCalledWith(1);
  });
});
