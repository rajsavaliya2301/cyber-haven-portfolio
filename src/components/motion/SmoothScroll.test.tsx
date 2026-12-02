import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { SmoothScroll } from "./SmoothScroll";

afterEach(() => vi.restoreAllMocks());

describe("SmoothScroll clicks", () => {
  const setup = () => {
    vi.spyOn(window, "matchMedia").mockImplementation(
      (q) => ({ matches: true, media: q, addEventListener() {}, removeEventListener() {} }) as unknown as MediaQueryList,
    );
    Element.prototype.scrollIntoView = vi.fn();
    render(
      <SmoothScroll>
        <a href="#x">go</a>
        <section id="x" />
      </SmoothScroll>,
    );
    return screen.getByText("go");
  };

  it("intercepts plain clicks", () => {
    const a = setup();
    expect(fireEvent.click(a)).toBe(false);
    expect(Element.prototype.scrollIntoView).toHaveBeenCalled();
  });

  it("moves focus to the link target", () => {
    const a = setup();
    fireEvent.click(a);
    const target = document.getElementById("x")!;
    expect(document.activeElement).toBe(target);
    expect(target).toHaveAttribute("tabindex", "-1");
  });

  it("leaves modified clicks alone", () => {
    const a = setup();
    expect(fireEvent.click(a, { ctrlKey: true })).toBe(true);
    expect(Element.prototype.scrollIntoView).not.toHaveBeenCalled();
  });
});
