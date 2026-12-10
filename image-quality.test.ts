import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import nextConfig from "./next.config";

// Next 16 coerces a `quality` that isn't in `images.qualities` to the closest
// allowed value (with only a dev warning), so nothing else fails when they drift.
const QUALITY_PROP = /quality=\{([^}]*)\}/g;

function tsxFiles(dir: string): string[] {
  return readdirSync(dir, { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith(".tsx"))
    .map((file) => path.join(dir, file));
}

const props = ["app", "components"].flatMap(tsxFiles).flatMap((file) =>
  [...readFileSync(file, "utf8").matchAll(QUALITY_PROP)].map((match) => ({
    file,
    value: (match[1] ?? "").trim(),
  })),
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
