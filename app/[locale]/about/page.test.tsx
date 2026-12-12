// @vitest-environment jsdom
import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { familyStory, familyStoryMore, greekDishesIntro } from "@/data/about";
import { getDictionary, type Locale } from "@/lib/dictionaries";
import Page, { generateMetadata } from "./page";

// jsdom has neither matchMedia nor IntersectionObserver, and Reveal needs both.
// matches: false means "the visitor has not asked for reduced motion".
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

describe("About page", () => {
  it.each(["en", "el"] satisfies Locale[])(
    "renders the page heading in %s",
    async (locale) => {
      const dict = await getDictionary(locale);

      render(await Page({ params: Promise.resolve({ locale }) }));

      expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
        dict.about,
      );
    },
  );
});

describe("About page, Our story", () => {
  it.each(["en", "el"] satisfies Locale[])(
    "renders the heading and every family story paragraph in %s",
    async (locale) => {
      const dict = await getDictionary(locale);

      render(await Page({ params: Promise.resolve({ locale }) }));

      expect(
        screen.getByRole("heading", { level: 2, name: dict.ourStory }),
      ).toBeDefined();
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

      const section = screen
        .getByRole("heading", { level: 2, name: dict.ourStory })
        .closest("section")!;
      const paragraphs = Array.from(
        section.querySelectorAll("p"),
        (p) => p.textContent,
      );
      expect(paragraphs).toEqual([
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

      const section = screen
        .getByRole("heading", { level: 2, name: dict.ourStory })
        .closest("section")!;
      const photo = within(section).getByRole("img", {
        name: dict.photoAlt.brothersCheers,
      });
      expect(photo.getAttribute("fetchpriority")).toBe("high");
      expect(photo.getAttribute("loading")).toBe("eager");
      expect(photo.style.backgroundImage).toContain("data:image");
    },
  );
});

describe("About page, Greek dishes", () => {
  it.each(["en", "el"] satisfies Locale[])(
    "renders the heading, intro and menu link in %s",
    async (locale) => {
      const dict = await getDictionary(locale);

      render(await Page({ params: Promise.resolve({ locale }) }));

      expect(
        screen.getByRole("heading", { level: 2, name: dict.greekDishes }),
      ).toBeDefined();
      for (const paragraph of greekDishesIntro[locale]) {
        expect(screen.getByText(paragraph)).toBeDefined();
      }
      const link = screen.getByRole("link", { name: dict.menuPreviewCta });
      expect(link.getAttribute("href")).toBe(`/${locale}/menu`);
    },
  );
});

describe("About page, no dish cards", () => {
  it.each(["en", "el"] satisfies Locale[])(
    "has no photo and no h3 under Greek dishes (%s)",
    async (locale) => {
      const dict = await getDictionary(locale);

      render(await Page({ params: Promise.resolve({ locale }) }));

      const section = screen
        .getByRole("heading", { level: 2, name: dict.greekDishes })
        .closest("section")!;
      expect(section.querySelector("img")).toBeNull();
      expect(section.querySelector("h3")).toBeNull();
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
    "puts the brother tabs between Our story and Greek dishes (%s)",
    async (locale) => {
      const dict = await getDictionary(locale);

      render(await Page({ params: Promise.resolve({ locale }) }));

      expect(
        screen
          .getAllByRole("heading", { level: 2 })
          .map((heading) => heading.textContent),
      ).toEqual([dict.ourStory, dict.meetTheFamily, dict.greekDishes]);

      const heading = screen.getByRole("heading", {
        level: 2,
        name: dict.meetTheFamily,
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
