
import { describe, it, expect } from "vitest";
import { validateCity } from "./validateCity";

describe("City Input Validation", () => {

  it("accepts a valid city name", () => {
    expect(validateCity("Mumbai")).toBe(true);
  });

  it("accepts city names with spaces", () => {
    expect(validateCity("New Delhi")).toBe(true);
  });

  it("rejects empty input", () => {
    expect(validateCity("")).toBe(false);
  });

  it("rejects spaces only", () => {
    expect(validateCity("   ")).toBe(false);
  });

  it("rejects invalid special characters", () => {
    expect(validateCity("Mumbai123")).toBe(false);
  });

  it("rejects names shorter than two characters", () => {
    expect(validateCity("A")).toBe(false);
  });

  it("accepts valid names with apostrophes", () => {
    expect(validateCity("L'Haÿ-les-Roses")).toBe(true);
  });

});
