import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// axe and Lighthouse can't judge text over a photo, so the worst case is computed
// here: sand text on the weakest charcoal overlay stop, over a pure white photo.

const ROOT = path.join(import.meta.dirname, "..");
const read = (file: string) => readFileSync(path.join(ROOT, file), "utf8");

type Rgb = number[];

const WHITE: Rgb = [255, 255, 255];

function token(name: string): Rgb {
  const match = read("app/globals.css").match(
    new RegExp(`--color-${name}:\\s*#([0-9a-f]{6})`, "i"),
  );
  if (!match?.[1]) throw new Error(`--color-${name} not found in globals.css`);
  return match[1].match(/../g)!.map((hex) => parseInt(hex, 16));
}

// WCAG 2 relative luminance and contrast ratio.
function luminance(color: Rgb): number {
  const [r, g, b] = color.map((channel) => {
    const c = channel / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}

function contrast(a: Rgb, b: Rgb): number {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light! + 0.05) / (dark! + 0.05);
}

// What the eye sees when `top` at `alpha` opacity covers `bottom`.
function blend(top: Rgb, bottom: Rgb, alpha: number): Rgb {
  return top.map((channel, i) => channel * alpha + bottom[i]! * (1 - alpha));
}

describe("PhotoHeader overlay contrast", () => {
  const stops = [
    ...read("components/photo-header.tsx").matchAll(
      /(?:from|via)-charcoal\/(\d+)/g,
    ),
  ].map((match) => Number(match[1]));

  it("finds at least one overlay stop (so the test cannot pass by checking nothing)", () => {
    expect(stops.length).toBeGreaterThan(0);
  });

  it("keeps sand text at 4.5:1 on the weakest stop over white", () => {
    const background = blend(
      token("charcoal"),
      WHITE,
      Math.min(...stops) / 100,
    );
    expect(contrast(token("sand"), background)).toBeGreaterThanOrEqual(4.5);
  });
});
