
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const css = readFileSync(
  resolve(process.cwd(), "src/App.css"),
  "utf-8"
);

describe("Responsive CSS Tests", () => {
  it("should include a tablet breakpoint", () => {
    expect(css).toMatch(/max-width:\s*900px/);
  });

  it("should include a mobile breakpoint", () => {
    expect(css).toMatch(/max-width:\s*600px/);
  });

  it("should include an extra-small mobile breakpoint", () => {
    expect(css).toMatch(/max-width:\s*380px/);
  });

  it("should adapt styles for touchscreen devices", () => {
    expect(css).toMatch(/hover:\s*none/);
    expect(css).toMatch(/pointer:\s*coarse/);
  });

  it("should provide touch-friendly button sizes", () => {
    expect(css).toMatch(/min-height:\s*44px/);
  });

  it("should support reduced motion preferences", () => {
    expect(css).toMatch(/prefers-reduced-motion:\s*reduce/);
  });

  it("should include keyboard focus styles", () => {
    expect(css).toMatch(/focus-visible/);
  });
});
