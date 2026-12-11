import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { brothers } from "./about";
import events from "./events.json";
import menu from "./menu.json";
import reviews from "./reviews.json";

// The repo root, resolved from this file (data/) instead of the working
// directory, so the test passes wherever Vitest is started from.
const ROOT = path.join(import.meta.dirname, "..");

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
      (imagePath) => !existsSync(path.join(ROOT, "public", imagePath)),
    );
    expect(missing).toEqual([]);
  });
});

// Components also hard-code some paths (hero image, Open Graph image). A quoted
// string that looks like an image path is checked the same way as the data.
// `\1` closes with the same quote it opened with, so "Sofia's" stays one string.
const QUOTED_STRING = /(["'])(.*?)\1/g;

function tsxFiles(dir: string): string[] {
  return readdirSync(path.join(ROOT, dir), {
    recursive: true,
    encoding: "utf8",
  })
    .filter((file) => file.endsWith(".tsx"))
    .map((file) => path.join(dir, file));
}

// A static import (`from "@/public/x.jpg"`) names the same file, so its
// specifier is turned into the "/x.jpg" form the rest of the test checks.
const PUBLIC_IMPORT = /from\s+"@\/public(\/[^"]+)"/g;

const componentPaths = [
  ...new Set(
    ["app", "components"]
      .flatMap(tsxFiles)
      .flatMap((file) => {
        const source = readFileSync(path.join(ROOT, file), "utf8");
        return [
          ...[...source.matchAll(QUOTED_STRING)].map((match) => match[2] ?? ""),
          ...[...source.matchAll(PUBLIC_IMPORT)].map((match) => match[1] ?? ""),
        ];
      })
      .filter((text) => IMAGE_PATH.test(text)),
  ),
];

describe("image paths in app/ and components/", () => {
  it("finds the hero photo, which is a static import", () => {
    expect(componentPaths).toContain("/anessis-hero-front.jpg");
  });

  it("finds at least one image path (so the test cannot pass by checking nothing)", () => {
    expect(componentPaths.length).toBeGreaterThan(0);
  });

  it("every image path exists in public/", () => {
    const missing = componentPaths.filter(
      (imagePath) => !existsSync(path.join(ROOT, "public", imagePath)),
    );
    expect(missing).toEqual([]);
  });
});
