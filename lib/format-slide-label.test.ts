import { describe, expect, it } from "vitest";
import { formatSlideLabel } from "./format-slide-label";

describe("formatSlideLabel", () => {
  it("fills the English template", () => {
    expect(formatSlideLabel("{current} of {total}", 2, 5)).toBe("2 of 5");
  });

  it("fills the Greek template", () => {
    expect(formatSlideLabel("{current} από {total}", 2, 5)).toBe("2 από 5");
  });

  it("handles a two-digit total", () => {
    expect(formatSlideLabel("{current} of {total}", 3, 12)).toBe("3 of 12");
  });
});
