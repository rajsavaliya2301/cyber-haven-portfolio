import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, act } from "@testing-library/react";
import { useActiveSection } from "./useActiveSection";

let cb: IntersectionObserverCallback;
const disconnect = vi.fn();
const observed: Element[] = [];

class FakeIO {
  constructor(c: IntersectionObserverCallback) {
    cb = c;
  }
  observe = (el: Element) => observed.push(el);
  unobserve = vi.fn();
  disconnect = disconnect;
  takeRecords = () => [];
}

const Probe = () => <span data-testid="a">{useActiveSection(["a", "b"]) ?? "none"}</span>;

describe("useActiveSection", () => {
  beforeEach(() => {
    observed.length = 0;
    disconnect.mockClear();
    vi.stubGlobal("IntersectionObserver", FakeIO);
    for (const id of ["a", "b"]) {
      const el = document.createElement("section");
      el.id = id;
      document.body.appendChild(el);
    }
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    document.body.innerHTML = "";
  });

  it("follows the intersecting section and disconnects on unmount", () => {
    const { getByTestId, unmount } = render(<Probe />);
    expect(observed).toHaveLength(2);
    expect(getByTestId("a").textContent).toBe("none");
    act(() => cb([{ isIntersecting: true, target: observed[1] } as IntersectionObserverEntry], {} as IntersectionObserver));
    expect(getByTestId("a").textContent).toBe("b");
    act(() => cb([{ isIntersecting: true, target: observed[0] } as IntersectionObserverEntry], {} as IntersectionObserver));
    expect(getByTestId("a").textContent).toBe("a");
    unmount();
    expect(disconnect).toHaveBeenCalled();
  });

  it("keeps the active id when an entry stops intersecting", () => {
    const { getByTestId } = render(<Probe />);
    act(() => cb([{ isIntersecting: true, target: observed[0] } as IntersectionObserverEntry], {} as IntersectionObserver));
    act(() => cb([{ isIntersecting: false, target: observed[0] } as IntersectionObserverEntry], {} as IntersectionObserver));
    expect(getByTestId("a").textContent).toBe("a");
  });
});
