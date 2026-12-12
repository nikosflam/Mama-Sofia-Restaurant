// @vitest-environment jsdom
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import menuData from "@/data/menu.json";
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
        // No photo banner: photos use `fill`, the dietary icons don't.
        expect(section.querySelector('img[data-nimg="fill"]')).toBeNull();
      }
    },
  );
});

describe("Menu page, dietary icons", () => {
  it.each<Locale>(["en", "el"])(
    "puts the right icon inside each flagged dish heading (%s)",
    async (locale) => {
      const dict = await getDictionary(locale);
      // A dish heading, found by the dish's name in menu.json.
      const iconsOf = (id: string) => {
        const dish = menuData.find((item) => item.id === id)!;
        const heading = screen.getByText(dish.name[locale], { selector: "h3" });
        return within(heading)
          .queryAllByRole("img")
          .map((icon) => [
            icon.getAttribute("alt"),
            // Only the file name: data/images.test.ts treats a quoted path
            // starting with a slash as a file that must be in public/.
            icon.getAttribute("src")?.split("/").pop(),
          ]);
      };

      render(await Page({ params: Promise.resolve({ locale }) }));

      for (const id of ["2", "19", "20", "26"]) {
        expect(iconsOf(id)).toEqual([
          [dict.dietary.vegetarian, "vegetarian.svg"],
        ]);
      }
      expect(iconsOf("16")).toEqual([[dict.dietary.vegan, "vegan.svg"]]);
      expect(iconsOf("1")).toEqual([]);
    },
  );
});

describe("Menu page, dietary legend", () => {
  it.each<Locale>(["en", "el"])(
    "explains both icons between the header and Beers (%s)",
    async (locale) => {
      const dict = await getDictionary(locale);

      const { container } = render(
        await Page({ params: Promise.resolve({ locale }) }),
      );

      const note = screen.getByText(dict.askAboutAllergens);
      const legend = note.previousElementSibling!;
      expect(legend.tagName).toBe("UL");
      const items = Array.from(legend.querySelectorAll("li"));
      expect(items.map((item) => item.textContent)).toEqual([
        dict.dietary.vegetarian,
        dict.dietary.vegan,
      ]);
      // The visible label says it all, so the icon adds nothing to read.
      expect(
        items.map((item) => item.querySelector("img")?.getAttribute("alt")),
      ).toEqual(["", ""]);

      const header = screen.getByRole("heading", { level: 1 });
      const beers = container.querySelector("section#beers")!;
      expect(
        header.compareDocumentPosition(legend) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
      expect(
        note.compareDocumentPosition(beers) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    },
  );
});
