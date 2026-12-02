import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { featuredProjects, otherProjects } from "@/data/projects";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectCard } from "@/components/projects/ProjectCard";

gsap.registerPlugin(ScrollTrigger);

// keep in sync with the `lg:motion-safe:` classes that lay the track out horizontally
const PIN_QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

const pad = (n: number) => String(n).padStart(2, "0");

const ProjectsSection = () => {
  const section = useRef<HTMLElement>(null);
  const pinned = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const pin = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia(section.current ?? undefined);
    mm.add(PIN_QUERY, () => {
      const el = track.current!;
      const distance = () => el.scrollWidth - window.innerWidth;
      const tween = gsap.to(el, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: pinned.current,
          pin: true,
          start: "top top",
          end: () => "+=" + distance(),
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
      pin.current = tween.scrollTrigger ?? null;
      // web fonts can swap in after ScrollTrigger's load refresh and shift the pin start (seen on a cold cache)
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
      return () => {
        pin.current = null;
      };
    });
    return () => mm.revert();
  }, []);

  // Keyboard focus on a featured card. Unpinned: plain scrollIntoView. Pinned: the track only moves with
  // page scroll, so scroll the window to the point in the pin range where this card is centred.
  const reveal = (e: React.FocusEvent<HTMLElement>) => {
    // keyboard only: scrolling on a mouse-down focus moves the link out from under the pointer and eats the click
    if (!e.target.matches(":focus-visible")) return;
    const card = e.currentTarget;
    const st = pin.current;
    if (!st) {
      card.scrollIntoView({ block: "nearest", inline: "center" });
      return;
    }
    const offset = card.offsetLeft + card.offsetWidth / 2 - window.innerWidth / 2;
    window.scrollTo(0, st.start + gsap.utils.clamp(0, st.end - st.start, offset));
  };

  return (
    <section ref={section} id="projects" className="relative py-24 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            index="03"
            label="Projects"
            title="Projects"
            subtitle="Security tools and systems built to enhance defensive and offensive capabilities."
          />
        </div>
      </div>

      <div
        ref={pinned}
        className="lg:motion-safe:flex lg:motion-safe:h-screen lg:motion-safe:items-center lg:motion-safe:overflow-x-clip lg:motion-safe:pt-20"
      >
        <div
          ref={track}
          className="relative mx-auto flex max-w-6xl flex-col gap-8 px-4 md:px-6 lg:motion-safe:mx-0 lg:motion-safe:w-max lg:motion-safe:max-w-none lg:motion-safe:flex-row lg:motion-safe:px-[max(1.5rem,calc((100vw_-_72rem)/2))]"
        >
          {featuredProjects.map((p, i) => (
            <ProjectCard
              key={p.title}
              project={p}
              variant="featured"
              counter={`${pad(i + 1)}/${pad(featuredProjects.length)}`}
              onFocus={reveal}
            />
          ))}
        </div>
      </div>

      <div className="container mx-auto mt-20 px-4 md:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex items-center gap-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">More projects</p>
            <span aria-hidden="true" className="h-px flex-1 bg-border" />
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {otherProjects.map((p) => (
              <ProjectCard key={p.title} project={p} variant="compact" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
