import { useRef, type ReactNode } from "react";
import { canHover, prefersReducedMotion } from "@/lib/motion";

export const Magnetic = ({ strength = 0.3, children }: { strength?: number; children: ReactNode }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const on = () => canHover() && !prefersReducedMotion();
  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || !on()) return;
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * strength;
    const dy = (e.clientY - (r.top + r.height / 2)) * strength;
    el.style.transform = `translate(${dx}px, ${dy}px)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  return (
    <span ref={ref} style={{ display: "inline-block", transition: "transform 0.2s ease-out" }} onPointerMove={move} onPointerLeave={reset}>
      {children}
    </span>
  );
};
