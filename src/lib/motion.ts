const mq = (q: string) =>
  typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia(q).matches;

export const prefersReducedMotion = (): boolean => mq("(prefers-reduced-motion: reduce)");
export const canHover = (): boolean => mq("(hover: hover)");

// When the featured projects pin and scroll sideways. Also the Tailwind `pin:` screen (tailwind.config.ts).
// em in a media query is the browser's default font size, so a large default font or a short window stacks the cards.
export const PIN_QUERY = "(min-width: 1024px) and (min-height: 35em) and (prefers-reduced-motion: no-preference)";

const GLYPHS = "!<>-_\\/[]{}=+*^?#ABCDEF0123456789";

export function scrambleFrame(target: string, progress: number, rand: () => number = Math.random): string {
  if (progress >= 1) return target;
  const done = Math.floor(progress * target.length);
  return [...target]
    .map((c, i) => (i < done || c === " " ? c : GLYPHS[Math.floor(rand() * GLYPHS.length)]))
    .join("");
}
