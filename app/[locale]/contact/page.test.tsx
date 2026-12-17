// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { getDictionary, type Locale } from "@/lib/dictionaries";
import Page from "./page";

describe("Contact page", () => {
  it.each<Locale>(["en", "el"])(
    "puts the only h1 in the hero, over the wine glasses photo, and the intro below it as the cards' heading (%s)",
    async (locale) => {
      const dict = await getDictionary(locale);

      render(await Page({ params: Promise.resolve({ locale }) }));

      const photo = screen.getByRole("img", {
        name: dict.photoAlt.contactHeader,
      });
      const headings = screen.getAllByRole("heading", { level: 1 });
      expect(headings.map((h) => h.textContent)).toEqual([dict.contactTitle]);
      // h1 -> text box -> hero box, which also holds the photo.
      const hero = headings[0]?.parentElement?.parentElement;
      expect(hero?.contains(photo)).toBe(true);
      const intro = screen.getByRole("heading", {
        level: 2,
        name: dict.contactIntro,
      });
      expect(hero?.contains(intro)).toBe(false);
    },
  );
});

describe("Contact page, private events", () => {
  it.each<Locale>(["en", "el"])(
    "shows the heading and text (%s)",
    async (locale) => {
      const dict = await getDictionary(locale);

      render(await Page({ params: Promise.resolve({ locale }) }));

      expect(
        screen.getByRole("heading", {
          level: 2,
          name: dict.privateEventsTitle,
        }),
      ).toBeDefined();
      expect(screen.getByText(dict.privateEventsText)).toBeDefined();
    },
  );
});
