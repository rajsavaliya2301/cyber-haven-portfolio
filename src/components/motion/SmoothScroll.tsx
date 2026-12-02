import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const NAV_OFFSET = -80;
let active: Lenis | null = null;

// eslint-disable-next-line react-refresh/only-export-components -- API fixed by task brief
export function scrollToHash(hash: string): void {
  const el = hash.length > 1 ? document.querySelector<HTMLElement>(hash) : null;
  if (!el) return;
  if (active) active.scrollTo(el, { offset: NAV_OFFSET });
  else el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

export const SmoothScroll = ({ children }: { children: ReactNode }) => {
  useEffect(() => {
    let lenis: Lenis | null = null;
    let tick: ((t: number) => void) | null = null;
    if (!prefersReducedMotion()) {
      lenis = new Lenis();
      active = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      tick = (t) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]');
      if (a && a.getAttribute("target") && a.getAttribute("target") !== "_self") return;
      const hash = a?.getAttribute("href");
      if (!hash || hash.length < 2 || !document.querySelector(hash)) return;
      e.preventDefault();
      scrollToHash(hash);
      history.replaceState(null, "", hash);
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      active = null;
    };
  }, []);

  return <>{children}</>;
};
