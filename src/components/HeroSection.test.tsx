import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import HeroSection from "./HeroSection";
import { RESUME_URL } from "@/data/profile";

vi.mock("./hero/HeroScene", () => ({ default: () => <div data-testid="hero-scene" /> }));

const realGetContext = HTMLCanvasElement.prototype.getContext;
const realWidth = window.innerWidth;

afterEach(() => {
  HTMLCanvasElement.prototype.getContext = realGetContext;
  Object.defineProperty(window, "innerWidth", { configurable: true, writable: true, value: realWidth });
});

describe("HeroSection", () => {
  it("hero shows name and CTAs without 3D", () => {
    render(<HeroSection />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Raj Savaliya");
    expect(screen.getByRole("link", { name: /view projects/i })).toHaveAttribute("href", "#projects");
    expect(screen.getByRole("link", { name: /contact/i })).toBeInTheDocument();
    expect(screen.queryAllByRole("link", { name: /resume/i })).toHaveLength(RESUME_URL ? 1 : 0);
    expect(screen.queryByTestId("hero-scene")).toBeNull();
  });

  it("lazy-mounts the 3D scene when WebGL is available", async () => {
    Object.defineProperty(window, "innerWidth", { configurable: true, writable: true, value: 1280 });
    HTMLCanvasElement.prototype.getContext = vi.fn(() => ({ getExtension: () => null })) as unknown as typeof realGetContext;
    render(<HeroSection />);
    expect(screen.queryByTestId("hero-scene")).toBeNull();
    expect(await screen.findByTestId("hero-scene")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Raj Savaliya");
  });
});
