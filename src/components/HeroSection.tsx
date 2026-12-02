import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from "react";
import { ArrowRight, ChevronDown, Download, Mail, MapPin } from "lucide-react";
import { profile, RESUME_URL } from "@/data/profile";
import { Magnetic } from "@/components/motion/Magnetic";
import { canUse3D } from "@/lib/webgl";
import { HeroFallback } from "./hero/HeroFallback";

// the only importer of three / @react-three/fiber, so 3D stays in its own chunk
const HeroScene = lazy(() => import("./hero/HeroScene"));

// a failed chunk load or WebGL init leaves the fallback instead of crashing the page
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const cta =
  "inline-flex items-center gap-2 px-6 py-3 font-mono text-sm uppercase tracking-wider focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const secondaryCta = `${cta} hud-frame border border-border bg-background/70 text-foreground`;

const HeroSection = () => {
  const [show3D, setShow3D] = useState(false);

  useEffect(() => {
    if (!canUse3D()) return;
    const mount = () => setShow3D(true);
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(mount, { timeout: 2000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(mount, 200);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden py-24">
      <HeroFallback />
      {show3D && (
        <SceneBoundary>
          <Suspense fallback={null}>
            <HeroScene onContextLost={() => setShow3D(false)} />
          </Suspense>
        </SceneBoundary>
      )}
      {/* scrims keep the text readable over the scene */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background"
      />

      <div className="container relative z-10 px-4 md:px-6">
        <div className="max-w-3xl">
          <p className="font-mono text-xs text-muted-foreground md:text-sm">
            <span className="text-primary">guest@portfolio</span>:~$ ./introduce.sh
            <span aria-hidden="true" className="ml-1 inline-block h-4 w-2 translate-y-0.5 bg-primary motion-safe:animate-pulse" />
          </p>

          <h1 className="mt-6 text-5xl font-bold tracking-tight text-foreground md:text-7xl lg:text-8xl">
            {profile.name}
          </h1>

          <p className="mt-4 font-mono text-base text-primary md:text-xl">
            <span aria-hidden="true" className="text-muted-foreground">
              &gt;{" "}
            </span>
            {profile.role}
          </p>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{profile.tagline}</p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Magnetic>
              <a href="#projects" className={`${cta} bg-primary font-semibold text-primary-foreground`}>
                View Projects
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </Magnetic>
            {RESUME_URL && (
              <Magnetic>
                <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className={secondaryCta}>
                  <Download aria-hidden="true" className="h-4 w-4" />
                  Resume
                </a>
              </Magnetic>
            )}
            <Magnetic>
              <a href="#contact" className={secondaryCta}>
                <Mail aria-hidden="true" className="h-4 w-4" />
                Contact
              </a>
            </Magnetic>
          </div>

          <p className="mt-12 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-primary" />
            {profile.location}
          </p>
        </div>
      </div>

      <a
        href="#about"
        className="scan-link absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground focus-visible:outline-none"
      >
        Scroll
        <ChevronDown aria-hidden="true" className="h-4 w-4" />
      </a>
    </section>
  );
};

export default HeroSection;
