// @vitest-environment jsdom
import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { getDictionary } from "@/lib/dictionaries";
import Page from "./page";

// jsdom has neither matchMedia nor IntersectionObserver, and Reveal needs both.
class NoopIntersectionObserver {
  observe() {}
  disconnect() {}
}

beforeEach(() => {
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockReturnValue({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }),
  );
  vi.stubGlobal("IntersectionObserver", NoopIntersectionObserver);
});

describe("Home page", () => {
  it("orders the sections About, menu preview, reviews, Events, Visit Us", async () => {
    const dict = await getDictionary("en");

    render(await Page({ params: Promise.resolve({ locale: "en" }) }));

    const headings = screen
      .getAllByRole("heading", { level: 2 })
      .map((heading) => heading.textContent);

    expect(headings).toEqual([
      dict.about,
      dict.menuPreview,
      dict.reviewsTitle,
      dict.events,
      dict.visitUs,
    ]);
  });

  it("gives the hero photo a blur placeholder", async () => {
    const dict = await getDictionary("en");

    render(await Page({ params: Promise.resolve({ locale: "en" }) }));

    // next/image paints the blur as a background image on the <img> itself.
    const photo = screen.getByRole("img", { name: dict.heroImageAlt });
    expect(photo.style.backgroundImage).toContain("data:image");
  });

  it("links the hero to the menu and the contact page", async () => {
    const dict = await getDictionary("en");

    render(await Page({ params: Promise.resolve({ locale: "en" }) }));

    const hero = within(
      screen.getByRole("heading", { level: 1 }).closest("section")!,
    );
    expect(
      hero.getByRole("link", { name: dict.heroCta }).getAttribute("href"),
    ).toBe("/en/menu");
    expect(
      hero.getByRole("link", { name: dict.contact }).getAttribute("href"),
    ).toBe("/en/contact");
  });

  it("gives the hero a scroll cue to the About section", async () => {
    const dict = await getDictionary("en");

    render(await Page({ params: Promise.resolve({ locale: "en" }) }));

    const hero = within(
      screen.getByRole("heading", { level: 1 }).closest("section")!,
    );
    expect(
      hero.getByRole("link", { name: dict.scrollToAbout }).getAttribute("href"),
    ).toBe("#about");
  });
});
