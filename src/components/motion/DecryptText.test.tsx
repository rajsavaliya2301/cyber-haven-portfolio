import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { DecryptText } from "./DecryptText";

afterEach(() => vi.restoreAllMocks());

describe("DecryptText", () => {
  it("renders final text immediately under reduced motion", () => {
    vi.spyOn(window, "matchMedia").mockImplementation(
      (q) => ({ matches: true, media: q, addEventListener() {}, removeEventListener() {} }) as unknown as MediaQueryList,
    );
    render(<DecryptText text="Projects" as="h2" />);
    expect(screen.getByRole("heading", { name: "Projects" })).toHaveTextContent("Projects");
  });
});
