// @vitest-environment jsdom
import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ourStoryTeaser } from "@/data/about";
import { getDictionary, type Locale } from "@/lib/dictionaries";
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
  it("orders the sections Our story, menu preview, beer band, reviews, Events, Visit Us", async () => {
    const dict = await getDictionary("en");

    render(await Page({ params: Promise.resolve({ locale: "en" }) }));

    const headings = screen
      .getAllByRole("heading", { level: 2 })
      .map((heading) => heading.textContent);

    expect(headings).toEqual([
      dict.ourStory,
      dict.menuPreview,
      dict.beerBandTitle,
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

  it.each(["en", "el"] satisfies Locale[])(
    "teases Our story with the brothers photo and a link to About (%s)",
    async (locale) => {
      const dict = await getDictionary(locale);

      render(await Page({ params: Promise.resolve({ locale }) }));

      const section = document.querySelector<HTMLElement>("section#about")!;
      const teaser = within(section);
      expect(teaser.getByRole("heading", { level: 2 }).textContent).toBe(
        dict.ourStory,
      );
      expect(teaser.getByText(ourStoryTeaser[locale])).toBeTruthy();
      const photo = teaser.getByRole("img", {
        name: dict.photoAlt.brothersCheers,
      });
      expect(photo.getAttribute("loading")).toBe("lazy");
      expect(photo.getAttribute("fetchpriority")).toBeNull();
      expect(photo.style.backgroundImage).toContain("data:image");
      expect(
        teaser.getByRole("link", { name: dict.about }).getAttribute("href"),
      ).toBe(`/${locale}/about`);
      expect(screen.queryByRole("tablist")).toBeNull();
    },
  );
});
