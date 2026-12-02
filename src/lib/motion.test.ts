import { describe, it, expect } from "vitest";
import { scrambleFrame } from "./motion";

describe("scrambleFrame", () => {
  it("ends on exact target", () => expect(scrambleFrame("Projects", 1)).toBe("Projects"));
  it("keeps resolved prefix and spaces", () => {
    const f = scrambleFrame("About me", 0.5, () => 0);
    expect(f.slice(0, 4)).toBe("Abou");
    expect(f[5]).toBe(" ");
    expect(f).toHaveLength(8);
  });
});
