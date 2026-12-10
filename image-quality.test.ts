import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import nextConfig from "./next.config";

// Resolve from this file, not the working directory, so the test passes
// wherever Vitest is started from.
const ROOT = import.meta.dirname;

// Next 16 coerces a `quality` that isn't in `images.qualities` to the closest
// allowed value (with only a dev warning), so nothing else fails when they drift.
const QUALITY_PROP = /quality=\{([^}]*)\}/g;

function tsxFiles(dir: string): string[] {
  return readdirSync(path.join(ROOT, dir), {
    recursive: true,
    encoding: "utf8",
  })
    .filter((file) => file.endsWith(".tsx"))
    .map((file) => path.join(dir, file));
}

const props = ["app", "components"].flatMap(tsxFiles).flatMap((file) =>
  [...readFileSync(path.join(ROOT, file), "utf8").matchAll(QUALITY_PROP)].map(
    (match) => ({
      file,
      value: (match[1] ?? "").trim(),
    }),
  ),
);

const allowed = nextConfig.images?.qualities ?? [];

describe("next/image quality", () => {
  it("finds at least one quality prop (so the test cannot pass by checking nothing)", () => {
    expect(props.length).toBeGreaterThan(0);
  });

  // A variable (`quality={q}`) fails too: a regex can't know its value.
  it("every quality prop is a number listed in images.qualities", () => {
    const invalid = props
      .filter(
        ({ value }) => !/^\d+$/.test(value) || !allowed.includes(Number(value)),
      )
      .map(({ file, value }) => `${file}: quality={${value}}`);
    expect(invalid).toEqual([]);
  });
});
