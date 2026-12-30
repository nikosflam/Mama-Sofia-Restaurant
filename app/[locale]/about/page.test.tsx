// @vitest-environment jsdom
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { familyStory, familyStoryMore } from "@/data/about";
import { getDictionary, type Locale } from "@/lib/dictionaries";
import Page, { generateMetadata } from "./page";

describe("About page", () => {
  it.each(["en", "el"] satisfies Locale[])(
    "puts the h1 in the hero, over the restaurant photo (%s)",
    async (locale) => {
      const dict = await getDictionary(locale);

      render(await Page({ params: Promise.resolve({ locale }) }));

      const photo = screen.getByRole("img", {
        name: dict.photoAlt.aboutHeader,
      });
      const heading = screen.getByRole("heading", { level: 1 });
      expect(heading.parentElement?.parentElement?.contains(photo)).toBe(true);
    },
  );
});

describe("About page, Our story", () => {
  it.each(["en", "el"] satisfies Locale[])(
    "renders the heading and every family story paragraph in %s",
    async (locale) => {
      const dict = await getDictionary(locale);

      render(await Page({ params: Promise.resolve({ locale }) }));

      expect(screen.getByRole("region", { name: dict.ourStory })).toBeDefined();
      for (const paragraph of familyStory[locale]) {
        expect(screen.getByText(paragraph)).toBeDefined();
      }
    },
  );
});

describe("About page, longer story placeholder", () => {
  it.each(["en", "el"] satisfies Locale[])(
    "follows the family story in Our story (%s)",
    async (locale) => {
      const dict = await getDictionary(locale);

      render(await Page({ params: Promise.resolve({ locale }) }));

      const section = screen.getByRole("region", { name: dict.ourStory });
      const paragraphs = Array.from(
        section.querySelectorAll("p"),
        (p) => p.textContent,
      );
      expect(paragraphs).toEqual([
        dict.ourStoryEyebrow,
        ...familyStory[locale],
        ...familyStoryMore[locale],
      ]);
    },
  );
});

describe("About page, brothers photo", () => {
  it.each(["en", "el"] satisfies Locale[])(
    "shows it in Our story as an eager, high-priority blur photo (%s)",
    async (locale) => {
      const dict = await getDictionary(locale);

      render(await Page({ params: Promise.resolve({ locale }) }));

      const section = screen.getByRole("region", { name: dict.ourStory });
      const photo = within(section).getByRole("img", {
        name: dict.photoAlt.brothersCheers,
      });
      expect(photo.getAttribute("fetchpriority")).toBe("high");
      expect(photo.getAttribute("loading")).toBe("eager");
      expect(photo.style.backgroundImage).toContain("data:image");
    },
  );
});

describe("About page, call to action", () => {
  it.each(["en", "el"] satisfies Locale[])(
    "links to reservations and the menu in %s",
    async (locale) => {
      const dict = await getDictionary(locale);

      render(await Page({ params: Promise.resolve({ locale }) }));

      const bookLink = screen.getByRole("link", { name: dict.bookTable });
      expect(bookLink.getAttribute("href")).toBe(`/${locale}/reservations`);
      const menuLink = screen.getByRole("link", { name: dict.heroCta });
      expect(menuLink.getAttribute("href")).toBe(`/${locale}/menu`);
    },
  );
});

describe("About page metadata", () => {
  it.each(["en", "el"] satisfies Locale[])(
    "sets the title, description and alternates in %s",
    async (locale) => {
      const dict = await getDictionary(locale);

      const metadata = await generateMetadata({
        params: Promise.resolve({ locale }),
      });

      expect(metadata.title).toBe(dict.about);
      expect(metadata.description).toBe(dict.aboutDescription);
      expect(metadata.alternates).toEqual({
        canonical: `/${locale}/about`,
        languages: {
          el: "/el/about",
          en: "/en/about",
          "x-default": "/en/about",
        },
      });
    },
  );
});

describe("About page, the brothers", () => {
  it.each(["en", "el"] satisfies Locale[])(
    "puts the brother tabs between Our story and the call to action (%s)",
    async (locale) => {
      const dict = await getDictionary(locale);

      render(await Page({ params: Promise.resolve({ locale }) }));

      expect(
        screen
          .getAllByRole("heading", { level: 2 })
          .map((heading) => heading.textContent),
      ).toEqual([dict.ourStory, dict.meetTheBrothers, dict.aboutCtaTitle]);

      const heading = screen.getByRole("heading", {
        level: 2,
        name: dict.meetTheBrothers,
      });
      const tablist = within(heading.closest("section")!).getByRole("tablist", {
        name: dict.chooseBrother,
      });
      expect(
        heading.compareDocumentPosition(tablist) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    },
  );
});
