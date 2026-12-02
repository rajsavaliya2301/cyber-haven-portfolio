import { prefersReducedMotion } from "@/lib/motion";

export function canUse3D(): boolean {
  if (typeof window === "undefined" || window.innerWidth < 768 || prefersReducedMotion()) return false;
  try {
    const canvas = document.createElement("canvas");
    return (canvas.getContext("webgl2") ?? canvas.getContext("webgl")) != null;
  } catch {
    return false;
  }
}
