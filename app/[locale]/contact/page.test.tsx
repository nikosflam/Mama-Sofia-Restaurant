// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { getDictionary, type Locale } from "@/lib/dictionaries";
import { site } from "@/lib/site";
import Page from "./page";

describe("Contact page", () => {
  it.each<Locale>(["en", "el"])(
    "puts the h1 and intro on the header photo, loaded first with a blur placeholder (%s)",
    async (locale) => {
      const dict = await getDictionary(locale);

      render(await Page({ params: Promise.resolve({ locale }) }));

      const photo = screen.getByRole("img", {
        name: dict.photoAlt.contactHeader,
      });
      const heading = screen.getByRole("heading", {
        level: 1,
        name: dict.contactTitle,
      });
      // h1 -> overlay -> header box, which also holds the photo.
      const header = heading.parentElement?.parentElement;
      expect(header?.contains(photo)).toBe(true);
      expect(header?.contains(screen.getByText(dict.contactIntro))).toBe(true);
      expect(photo.getAttribute("fetchpriority")).toBe("high");
      expect(photo.getAttribute("loading")).toBe("eager");
      expect(photo.style.backgroundImage).toContain("data:image");
      expect(photo.getAttribute("sizes")).toBe(
        "(min-width: 768px) 720px, (min-width: 640px) calc(100vw - 3rem), calc(100vw - 2rem)",
      );
    },
  );
});

describe("Contact page, private events", () => {
  it.each<Locale>(["en", "el"])(
    "shows the heading, text and a call link (%s)",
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
      const link = screen.getByRole("link", {
        name: new RegExp(dict.privateEventsCall),
      });
      expect(link.getAttribute("href")).toBe(`tel:${site.phone.e164}`);
    },
  );
});
