import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { SectionHeading } from "./SectionHeading";

describe("SectionHeading", () => {
  it("renders the mono label and the title as an h2", () => {
    render(<SectionHeading index="01" label="About" title="About Me" subtitle="Who I am" />);
    expect(screen.getByText("01 // About")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "About Me" })).toBeInTheDocument();
    expect(screen.getByText("Who I am")).toBeInTheDocument();
  });
});
