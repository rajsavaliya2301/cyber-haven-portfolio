import { describe, it, expect, vi, afterEach } from "vitest";
import { canUse3D } from "./webgl";

const realGetContext = HTMLCanvasElement.prototype.getContext;
const realWidth = window.innerWidth;

const env = (width: number, ctx: unknown) => {
  Object.defineProperty(window, "innerWidth", { configurable: true, writable: true, value: width });
  HTMLCanvasElement.prototype.getContext = vi.fn(() => ctx) as unknown as typeof realGetContext;
};

afterEach(() => {
  HTMLCanvasElement.prototype.getContext = realGetContext;
  Object.defineProperty(window, "innerWidth", { configurable: true, writable: true, value: realWidth });
  vi.restoreAllMocks();
});

describe("canUse3D", () => {
  it("canUse3D false when no WebGL", () => {
    env(1280, null);
    expect(canUse3D()).toBe(false);
  });

  it("canUse3D false under 768px", () => {
    env(500, {});
    expect(canUse3D()).toBe(false);
  });

  it("canUse3D false with reduced motion", () => {
    env(1280, {});
    vi.spyOn(window, "matchMedia").mockImplementation(
      (q) => ({ matches: q.includes("reduce"), media: q }) as unknown as MediaQueryList,
    );
    expect(canUse3D()).toBe(false);
  });

  it("canUse3D true on wide screen with WebGL, and frees the probe context", () => {
    const loseContext = vi.fn();
    env(1280, { getExtension: (name: string) => (name === "WEBGL_lose_context" ? { loseContext } : null) });
    expect(canUse3D()).toBe(true);
    expect(HTMLCanvasElement.prototype.getContext).toHaveBeenCalledWith("webgl2", { failIfMajorPerformanceCaveat: true });
    expect(loseContext).toHaveBeenCalled();
  });
});
