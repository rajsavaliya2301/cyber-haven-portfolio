import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import ProjectsSection from "./ProjectsSection";
import { projects } from "@/data/projects";

const realMatchMedia = window.matchMedia;

afterEach(() => {
  window.matchMedia = realMatchMedia;
  vi.restoreAllMocks();
});

describe("ProjectsSection", () => {
  it("renders all 12 projects", () => {
    render(<ProjectsSection />);
    expect(projects).toHaveLength(12);
    for (const p of projects) expect(screen.getByText(p.title)).toBeInTheDocument();
  });

  it("shows highlights for a project without a repo link", () => {
    render(<ProjectsSection />);
    const hackSpeak = projects.find((p) => p.title === "HackSpeak")!;
    expect(hackSpeak.repoUrl).toBeUndefined();
    expect(screen.getByText(hackSpeak.highlights[0])).toBeInTheDocument();
  });

  it("repo links are real and open safely", () => {
    render(<ProjectsSection />);
    const links = screen.getAllByRole("link", { name: /github/i });
    expect(links).toHaveLength(11);
    links.forEach((l) => {
      expect(l).toHaveAttribute("target", "_blank");
      expect(l).toHaveAttribute("rel", "noopener noreferrer");
      expect(l.getAttribute("href")).toMatch(/^https:\/\/github\.com\/rajsavaliya2301\//);
    });
  });

  it("focusing a featured card scrolls it into view", () => {
    // jsdom has no scrollIntoView
    const spy = vi.fn();
    Element.prototype.scrollIntoView = spy;
    render(<ProjectsSection />);
    const link = screen.getByRole("link", { name: "View DarkTrace on GitHub" });
    link.focus();
    expect(spy).toHaveBeenCalledWith({ block: "nearest", inline: "center" });
    expect(spy.mock.contexts[0]).toContainElement(link);
  });

  it("tilts at most 6deg on hover-capable pointers and resets on leave", () => {
    window.matchMedia = ((q: string) => ({ ...realMatchMedia(q), matches: q === "(hover: hover)" })) as typeof window.matchMedia;
    render(<ProjectsSection />);
    const card = screen.getByRole("heading", { name: "DarkTrace" }).closest("article")!;
    vi.spyOn(card, "getBoundingClientRect").mockReturnValue({ left: 0, top: 0, width: 200, height: 100 } as DOMRect);
    // jsdom 20 has no PointerEvent, so fireEvent.pointerMove would drop clientX
    fireEvent(card, new MouseEvent("pointermove", { bubbles: true, clientX: 200, clientY: 0 }));
    const deg = [...card.style.transform.matchAll(/rotate[XY]\((-?[\d.]+)deg\)/g)].map((m) => Math.abs(Number(m[1])));
    expect(deg).toHaveLength(2);
    expect(Math.max(...deg)).toBeGreaterThan(0);
    expect(Math.max(...deg)).toBeLessThanOrEqual(6);
    fireEvent.pointerLeave(card);
    expect(card.style.transform).toBe("");
  });

  it("does not tilt without a hover-capable pointer", () => {
    render(<ProjectsSection />);
    const card = screen.getByRole("heading", { name: "DarkTrace" }).closest("article")!;
    fireEvent(card, new MouseEvent("pointermove", { bubbles: true, clientX: 200, clientY: 0 }));
    expect(card.style.transform).toBe("");
  });
});
