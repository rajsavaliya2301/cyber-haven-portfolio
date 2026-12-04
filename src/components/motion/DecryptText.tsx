import { useEffect, useRef, useState, type ElementType } from "react";
import { prefersReducedMotion, scrambleFrame } from "@/lib/motion";

const DURATION = 600;

export const DecryptText = ({ text, as: Tag = "span", className }: { text: string; as?: ElementType; className?: string }) => {
  const ref = useRef<HTMLElement>(null);
  const instant = prefersReducedMotion() || typeof IntersectionObserver === "undefined";
  const [out, setOut] = useState(instant ? text : scrambleFrame(text, 0));

  useEffect(() => {
    const el = ref.current;
    if (instant || !el) return;
    let raf = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min((now - start) / DURATION, 1);
        setOut(scrambleFrame(text, p));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [text, instant]);

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </Tag>
  );
};
