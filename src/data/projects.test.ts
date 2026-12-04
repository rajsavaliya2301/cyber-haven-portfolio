import { it, expect } from "vitest";
import { projects, featuredProjects, otherProjects } from "./projects";

it("has exactly 4 featured, in spec order", () => {
  expect(featuredProjects.map(p => p.title)).toEqual(
    ["DarkTrace", "SentinelHive", "Sentinel", "Security Vulnerability Management Portal"]);
});
it("repo urls point at rajsavaliya2301", () => {
  for (const p of projects) if (p.repoUrl)
    expect(p.repoUrl).toMatch(/^https:\/\/github\.com\/rajsavaliya2301\/[A-Za-z0-9_.-]+$/);
});
it("has no duplicate titles and 12 projects total", () => {
  expect(new Set(projects.map(p => p.title)).size).toBe(projects.length);
  expect(projects.length).toBe(12);
  expect(otherProjects.length).toBe(8);
});
it("only HackSpeak has no repo", () => {
  expect(projects.filter(p => !p.repoUrl).map(p => p.title)).toEqual(["HackSpeak"]);
});
