import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { brothers } from "./about";
import events from "./events.json";
import menu from "./menu.json";
import reviews from "./reviews.json";

const IMAGE_PATH = /^\/.+\.(jpe?g|png|webp|avif|gif|svg)$/i;

// Collects every string in the data that looks like an image path, wherever it
// is nested, so a new image field is checked without editing this test.
function imagePaths(value: unknown): string[] {
  if (typeof value === "string") {
    return IMAGE_PATH.test(value) ? [value] : [];
  }
  if (value && typeof value === "object") {
    return Object.values(value).flatMap(imagePaths);
  }
  return [];
}

const paths = [...new Set(imagePaths([brothers, events, menu, reviews]))];

describe("image paths in data/", () => {
  it("finds at least one image path (so the test cannot pass by checking nothing)", () => {
    expect(paths.length).toBeGreaterThan(0);
  });

  it("every image path exists in public/", () => {
    const missing = paths.filter(
      (imagePath) => !existsSync(path.join(process.cwd(), "public", imagePath)),
    );
    expect(missing).toEqual([]);
  });
});
