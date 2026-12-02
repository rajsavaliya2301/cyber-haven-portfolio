import { describe, it, expect, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import AboutSection from "./AboutSection";
import SkillsSection from "./SkillsSection";
import ExperienceSection from "./ExperienceSection";
import CertificationsSection from "./CertificationsSection";
import ContactSection from "./ContactSection";
import { profile } from "@/data/profile";

const sections = [AboutSection, SkillsSection, ExperienceSection, CertificationsSection, ContactSection];
const realMatchMedia = window.matchMedia;

afterEach(() => {
  window.matchMedia = realMatchMedia;
});

const hiddenCount = () =>
  sections.map((Section) => {
    const { container, unmount } = render(<Section />);
    const n = container.querySelectorAll('[style*="opacity: 0"]').length;
    unmount();
    return n;
  });

describe("restyled sections", () => {
  it("hold content back for a reveal when motion is allowed", () => {
    hiddenCount().forEach((n) => expect(n).toBeGreaterThan(0));
  });

  it("show content in its final state under reduced motion", () => {
    window.matchMedia = ((q: string) => ({
      ...realMatchMedia(q),
      matches: q === "(prefers-reduced-motion: reduce)",
    })) as typeof window.matchMedia;
    expect(hiddenCount()).toEqual(sections.map(() => 0));
  });

  it("keep the real contact and verify links", () => {
    render(<ContactSection />);
    render(<CertificationsSection />);
    expect(screen.getByRole("link", { name: /send message/i })).toHaveAttribute("href", `mailto:${profile.email}`);
    expect(screen.getByRole("link", { name: /linkedin/i })).toHaveAttribute("href", profile.linkedin);
    expect(screen.getByRole("link", { name: /verify badge/i }).getAttribute("href")).toMatch(
      /^https:\/\/aspen\.eccouncil\.org\/VerifyBadge/,
    );
  });
});
