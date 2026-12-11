import { describe, expect, it } from "vitest";
import en from "../dictionaries/en.json";
import el from "../dictionaries/el.json";

// Turns nested JSON into { "contactErrors.required": "...", "privacySections.0.title": "..." }
// so two dictionaries can be compared key by key, however deeply nested.
function flatten(value: unknown, prefix = ""): Record<string, string> {
  if (typeof value === "string") {
    return { [prefix]: value };
  }
  if (typeof value !== "object" || value === null) {
    const found = value === null ? "null" : typeof value;
    throw new Error(
      `Dictionary value at "${prefix}" must be a string, got ${found}`,
    );
  }
  const result: Record<string, string> = {};
  for (const [key, child] of Object.entries(value)) {
    Object.assign(result, flatten(child, prefix ? `${prefix}.${key}` : key));
  }
  return result;
}

const flatEn = flatten(en);
const flatEl = flatten(el);

describe("dictionaries", () => {
  it("el has every key that en has", () => {
    const missing = Object.keys(flatEn).filter((key) => !(key in flatEl));
    expect(missing).toEqual([]);
  });

  it("en has every key that el has", () => {
    const missing = Object.keys(flatEl).filter((key) => !(key in flatEn));
    expect(missing).toEqual([]);
  });

  it.each([
    ["en", flatEn],
    ["el", flatEl],
  ])("%s slideLabel has {current} and {total}", (_locale, flat) => {
    expect(flat.slideLabel).toContain("{current}");
    expect(flat.slideLabel).toContain("{total}");
  });

  it.each([
    ["en", flatEn],
    ["el", flatEl],
  ])("%s has no empty values", (_locale, flat) => {
    const empty = Object.entries(flat)
      .filter(([, text]) => text.trim() === "")
      .map(([key]) => key);
    expect(empty).toEqual([]);
  });
});
