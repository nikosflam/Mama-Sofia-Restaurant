import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// Resolve from this file, not the working directory, so the test passes
// wherever Vitest is started from.
const ROOT = import.meta.dirname;

// Tailwind v4's translate-* and scale-* set the CSS `translate` and `scale`
// properties, so `transform: none` can't undo them for a user who asked for
// less motion. Only `motion-safe:` keeps them off, so a hover or press movement
// without it is a bug. Keyframe animations (`animate-*`) are the same, on any
// state.
const MOVEMENT = /^-?(translate|scale)(-|$)/;
const ANIMATION = /^animate-/;

// Splits each class token on ":" (variants first, the utility last) and
// returns the tokens that move on hover/active, or animate, without
// `motion-safe:`.
function unsafeMotionClasses(source: string): string[] {
  return (source.match(/[^\s"'`]+/g) ?? []).filter((token) => {
    const parts = token.split(":");
    const utility = parts.pop() ?? "";
    if (parts.includes("motion-safe")) return false;
    return (
      ANIMATION.test(utility) ||
      (MOVEMENT.test(utility) &&
        (parts.includes("hover") || parts.includes("active")))
    );
  });
}

function tsxFiles(dir: string): string[] {
  return readdirSync(path.join(ROOT, dir), {
    recursive: true,
    encoding: "utf8",
  })
    .filter((file) => file.endsWith(".tsx"))
    .map((file) => path.join(dir, file));
}

describe("unsafeMotionClasses", () => {
  it("flags animate-* utilities without motion-safe", () => {
    expect(
      unsafeMotionClasses("animate-fade-up motion-safe:animate-hero-zoom"),
    ).toEqual(["animate-fade-up"]);
  });

  it("flags hover and active movement without motion-safe", () => {
    expect(
      unsafeMotionClasses(
        'className="hover:scale-105 active:-translate-y-1 hover:translate-x-2"',
      ),
    ).toEqual([
      "hover:scale-105",
      "active:-translate-y-1",
      "hover:translate-x-2",
    ]);
  });

  it("accepts motion-safe movement and movement that is not on hover/active", () => {
    expect(
      unsafeMotionClasses(
        "motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 hover:motion-safe:scale-105 translate-y-4 data-[reveal=hidden]:translate-y-4 hover:bg-olive/90",
      ),
    ).toEqual([]);
  });
});

describe("button motion in app/ and components/", () => {
  const files = ["app", "components"].flatMap(tsxFiles);

  it("scans some files (so the test cannot pass by checking nothing)", () => {
    expect(files.length).toBeGreaterThan(0);
  });

  it("every hover/active movement and animate-* class is behind motion-safe:", () => {
    const found = files.flatMap((file) =>
      unsafeMotionClasses(readFileSync(path.join(ROOT, file), "utf8")).map(
        (token) => `${file}: ${token}`,
      ),
    );
    expect(found).toEqual([]);
  });
});
