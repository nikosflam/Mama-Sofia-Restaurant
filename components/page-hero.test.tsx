// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import path from "node:path";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import PageHero from "./page-hero";

const image = {
  src: "/hero",
  width: 1600,
  height: 900,
  blurDataURL: "data:image/gif;base64,R0lGODlhAQABAAAAACw=",
};
const ROOT = path.join(import.meta.dirname, "..");
const read = (file: string) => readFileSync(path.join(ROOT, file), "utf8");

describe("PageHero", () => {
  it("renders the title as the h1 and the subtitle when given", () => {
    render(
      <PageHero image={image} alt="A photo" title="Title" subtitle="Sub" />,
    );

    expect(
      screen.getByRole("heading", { level: 1, name: "Title" }),
    ).toBeDefined();
    expect(screen.getByText("Sub")).toBeDefined();
  });

  it("renders no subtitle paragraph without one", () => {
    const { container } = render(
      <PageHero image={image} alt="A photo" title="Title" />,
    );

    expect(container.querySelector("p")).toBeNull();
  });

  it("loads the photo first, full width (it is the LCP element)", () => {
    render(<PageHero image={image} alt="A photo" title="Title" />);

    const photo = screen.getByRole("img", { name: "A photo" });
    expect(photo.getAttribute("sizes")).toBe("100vw");
    expect(photo.getAttribute("fetchpriority")).toBe("high");
    expect(photo.getAttribute("loading")).toBe("eager");
  });

  it("animates only the title: the photo and the overlays never fade in", () => {
    const { container } = render(
      <PageHero image={image} alt="A photo" title="Title" />,
    );

    const photo = screen.getByRole("img", { name: "A photo" });
    const title = screen.getByRole("heading", { level: 1 });
    expect(title.parentElement?.className).toContain(
      "motion-safe:animate-fade-up",
    );
    // Every animated element is the title's wrapper, and only that one.
    const animated = Array.from(container.querySelectorAll("*")).filter((el) =>
      /\banimate-/.test(el.className.toString()),
    );
    expect(animated).toEqual([title.parentElement]);
    expect(photo.className).not.toContain("opacity-0");
  });
});

// axe and Lighthouse can't judge text over a photo, so the worst case is
// computed here: sand text over a pure white photo, under both overlays.
describe("PageHero overlay contrast", () => {
  const source = read("components/page-hero.tsx");
  const flat = Number(source.match(/bg-charcoal\/(\d+)"/)?.[1]);
  const scrim = Number(source.match(/bg-radial from-charcoal\/(\d+)/)?.[1]);

  it("finds both overlay layers (so the test cannot pass by checking nothing)", () => {
    expect(flat).toBeGreaterThan(0);
    expect(scrim).toBeGreaterThan(0);
  });

  it("keeps sand text at 4.5:1 behind the title, even over a white photo", () => {
    const css = read("app/globals.css");
    const hex = (name: string) =>
      css
        .match(new RegExp(`--color-${name}:\\s*#([0-9a-f]{6})`, "i"))![1]!
        .match(/../g)!
        .map((h) => parseInt(h, 16));
    const lum = (rgb: number[]) => {
      const [r, g, b] = rgb.map((v) => {
        const c = v / 255;
        return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
    };
    // Two layers of charcoal over white behave like one layer at this alpha.
    const alpha = 1 - (1 - flat / 100) * (1 - scrim / 100);
    const charcoal = hex("charcoal");
    const background = charcoal.map((c) => c * alpha + 255 * (1 - alpha));
    const ratio = (lum(hex("sand")) + 0.05) / (lum(background) + 0.05);

    expect(ratio).toBeGreaterThanOrEqual(4.5);
  });
});
