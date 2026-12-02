import { describe, it, expect } from "vitest";
import { render, fireEvent } from "@testing-library/react";
import { useSpotlight } from "./useSpotlight";

const Box = () => {
  const ref = useSpotlight<HTMLDivElement>();
  return <div ref={ref} data-testid="b" />;
};

describe("useSpotlight", () => {
  it("sets --x/--y on pointermove", () => {
    const { getByTestId } = render(<Box />);
    const el = getByTestId("b");
    el.getBoundingClientRect = () => ({ left: 0, top: 0 }) as DOMRect;
    fireEvent(el, new MouseEvent("pointermove", { clientX: 10, clientY: 20 })); // jsdom has no PointerEvent
    expect(el.style.getPropertyValue("--x")).toBe("10px");
    expect(el.style.getPropertyValue("--y")).toBe("20px");
  });
});
