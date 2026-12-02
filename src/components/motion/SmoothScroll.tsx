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
  const el = hash.length > 1 ? document.getElementById(hash.slice(1)) : null;
  if (!el) return;
  if (active) {
    // Lenis clamps to a max scroll it re-measures only 250ms after a resize; stale on a deep-link load
    active.resize();
    active.scrollTo(el, { offset: NAV_OFFSET });
  }
  else el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
  // move keyboard / screen-reader focus to the target like a native anchor jump would
  if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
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
      if (!hash || hash.length < 2 || !document.getElementById(hash.slice(1))) return;
      e.preventDefault();
      scrollToHash(hash);
      history.replaceState(null, "", hash);
    };
    document.addEventListener("click", onClick);

    // deep links: the browser's own fragment jump lands before layout settles (pin, web fonts), so redo it
    let live = true;
    if (location.hash) document.fonts?.ready.then(() => live && scrollToHash(location.hash));

    return () => {
      live = false;
      document.removeEventListener("click", onClick);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      active = null;
    };
  }, []);

  return <>{children}</>;
};
