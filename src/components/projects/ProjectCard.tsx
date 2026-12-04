import { Github } from "lucide-react";
import type { Project } from "@/data/projects";
import { useSpotlight } from "@/hooks/useSpotlight";
import { canHover, prefersReducedMotion } from "@/lib/motion";

const MAX_TILT = 6; // degrees

export const ProjectCard = ({
  project,
  variant,
  counter,
  onFocus,
}: {
  project: Project;
  variant: "featured" | "compact";
  counter?: string;
  onFocus?: React.FocusEventHandler<HTMLElement>;
}) => {
  const ref = useSpotlight<HTMLElement>();
  const featured = variant === "featured";
  // a project without a repo link has only its highlights to show for itself
  const showHighlights = featured || !project.repoUrl;

  // written straight to style so a pointer move never re-renders
  const tilt = (e: React.PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el || !canHover() || prefersReducedMotion()) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1200px) rotateX(${(-py * 2 * MAX_TILT).toFixed(2)}deg) rotateY(${(px * 2 * MAX_TILT).toFixed(2)}deg)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <article
      ref={ref}
      onPointerMove={tilt}
      onPointerLeave={reset}
      onFocus={onFocus}
      className={`hud-frame spotlight flex flex-col border border-border bg-card/60 transition-transform duration-200 ease-out motion-reduce:transition-none ${
        featured
          ? "p-6 md:p-10 pin:min-h-[min(60vh,560px)] pin:w-[min(80vw,900px)] pin:shrink-0"
          : "p-6"
      }`}
    >
      {counter && <p aria-hidden="true" className="font-mono text-xs tracking-[0.2em] text-primary">{counter}</p>}

      <div className={featured ? "mt-6 grid flex-1 gap-8 md:grid-cols-2" : "flex flex-1 flex-col"}>
        <div>
          <h3 className={`font-bold tracking-tight text-foreground ${featured ? "text-2xl md:text-4xl" : "text-lg"}`}>
            {project.title}
          </h3>
          <p className={`mt-2 font-mono text-primary ${featured ? "text-sm" : "text-xs"}`}>{project.subtitle}</p>
          <p className={`mt-4 leading-relaxed text-muted-foreground ${featured ? "" : "text-sm"}`}>
            {project.description}
          </p>
        </div>

        <div className={featured ? "" : "mt-auto pt-5"}>
          {showHighlights && (
            <ul className="space-y-3 text-sm text-foreground/90">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-3">
                  <span aria-hidden="true" className="font-mono text-primary">
                    +
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          )}
          <ul aria-label="Tech stack" className={`flex flex-wrap gap-2 ${showHighlights ? "mt-6" : ""}`}>
            {project.tags.map((tag) => (
              <li key={tag} className="border border-border px-2 py-1 font-mono text-[11px] text-muted-foreground">
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {project.repoUrl && (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${project.title} on GitHub`}
          className="scan-link mt-6 inline-flex items-center gap-2 self-start font-mono text-xs uppercase tracking-wider text-foreground focus-visible:outline-none"
        >
          <Github aria-hidden="true" className="h-4 w-4" />
          GitHub
        </a>
      )}
    </article>
  );
};
