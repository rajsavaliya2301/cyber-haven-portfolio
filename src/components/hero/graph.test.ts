import { describe, it, expect } from "vitest";
import { buildGraph } from "./graph";

describe("buildGraph", () => {
  const g = buildGraph();

  it("is deterministic", () => expect(buildGraph()).toEqual(g));

  it("has 120 nodes, ~8% flagged", () => {
    expect(g.pos).toHaveLength(120 * 3);
    expect(g.threat.filter(Boolean)).toHaveLength(10);
  });

  it("links every node with unique, non-self edges", () => {
    const keys = g.edges.map(([a, b]) => `${a}-${b}`);
    expect(new Set(keys).size).toBe(keys.length);
    expect(g.edges.every(([a, b]) => a < b)).toBe(true);
    const linked = new Set(g.edges.flat());
    expect(linked.size).toBe(120);
  });
});
