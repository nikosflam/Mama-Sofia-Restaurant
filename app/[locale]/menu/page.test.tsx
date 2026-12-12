// @vitest-environment jsdom
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { getDictionary, type Locale } from "@/lib/dictionaries";
import Page from "./page";

describe("Menu page", () => {
  it.each<Locale>(["en", "el"])(
    "puts the h1 on the header photo, loaded first with a blur placeholder (%s)",
    async (locale) => {
      const dict = await getDictionary(locale);

      render(await Page({ params: Promise.resolve({ locale }) }));

      const photo = screen.getByRole("img", {
        name: dict.photoAlt.menuHeader,
      });
      const heading = screen.getByRole("heading", {
        level: 1,
        name: dict.menu,
      });
      // h1 -> overlay -> header box, which also holds the photo.
      expect(heading.parentElement?.parentElement?.contains(photo)).toBe(true);
      expect(photo.getAttribute("fetchpriority")).toBe("high");
      expect(photo.getAttribute("loading")).toBe("eager");
      expect(photo.style.backgroundImage).toContain("data:image");
    },
  );

  it.each<Locale>(["en", "el"])(
    "gives only the Beers section an anchor and a lazy photo banner (%s)",
    async (locale) => {
      const dict = await getDictionary(locale);

      const { container } = render(
        await Page({ params: Promise.resolve({ locale }) }),
      );

      const beers = within(
        container.querySelector<HTMLElement>("section#beers")!,
      );
      const photo = beers.getByRole("img", {
        name: dict.photoAlt.beerBanner,
      });
      const heading = beers.getByRole("heading", {
        level: 2,
        name: dict.beers,
      });
      expect(heading.parentElement?.parentElement?.contains(photo)).toBe(true);
      expect(photo.getAttribute("fetchpriority")).not.toBe("high");
      expect(photo.style.backgroundImage).toContain("data:image");

      for (const name of [dict.drinks, dict.dishes]) {
        const section = screen
          .getByRole("heading", { level: 2, name })
          .closest("section")!;
        expect(within(section).queryByRole("img")).toBeNull();
      }
    },
  );
});
