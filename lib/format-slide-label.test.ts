import { describe, expect, it } from "vitest";
import { formatSlideLabel } from "./format-slide-label";

describe("formatSlideLabel", () => {
  it("fills the English template", () => {
    expect(formatSlideLabel("{current} of {total}", 2, 5)).toBe("2 of 5");
  });
});
