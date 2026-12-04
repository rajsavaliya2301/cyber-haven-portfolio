import { prefersReducedMotion } from "@/lib/motion";

export function canUse3D(): boolean {
  if (typeof window === "undefined" || window.innerWidth < 768 || prefersReducedMotion()) return false;
  try {
    const canvas = document.createElement("canvas");
    // software-only WebGL (major performance caveat) counts as no WebGL: the static fallback is cheaper
    const opts = { failIfMajorPerformanceCaveat: true };
    const gl = canvas.getContext("webgl2", opts) ?? canvas.getContext("webgl", opts);
    // free the probe context now; browsers cap live WebGL contexts
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return gl != null;
  } catch {
    return false;
  }
}
