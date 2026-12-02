const mq = (q: string) =>
  typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia(q).matches;

export const prefersReducedMotion = (): boolean => mq("(prefers-reduced-motion: reduce)");
export const canHover = (): boolean => mq("(hover: hover)");

const GLYPHS = "!<>-_\\/[]{}=+*^?#ABCDEF0123456789";

export function scrambleFrame(target: string, progress: number, rand: () => number = Math.random): string {
  if (progress >= 1) return target;
  const done = Math.floor(progress * target.length);
  return [...target]
    .map((c, i) => (i < done || c === " " ? c : GLYPHS[Math.floor(rand() * GLYPHS.length)]))
    .join("");
}
