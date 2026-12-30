// @vitest-environment jsdom
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import menuData from "@/data/menu.json";
import { getDictionary, type Locale } from "@/lib/dictionaries";
import Page from "./page";

describe("Menu page", () => {
  it.each<Locale>(["en", "el"])(
    "puts the only h1 in the hero, over the header photo (%s)",
    async (locale) => {
      const dict = await getDictionary(locale);

      render(await Page({ params: Promise.resolve({ locale }) }));

      const photo = screen.getByRole("img", {
        name: dict.photoAlt.menuHeader,
      });
      const headings = screen.getAllByRole("heading", { level: 1 });
      expect(headings.map((h) => h.textContent)).toEqual([dict.menu]);
      // h1 -> text box -> hero box, which also holds the photo.
      expect(headings[0]?.parentElement?.parentElement?.contains(photo)).toBe(
        true,
      );
    },
  );

  it.each<Locale>(["en", "el"])(
    "puts a lazy photo band above the Draft beers, Bottles & cans, Beer flights, Drinks and Dishes headings only (%s)",
    async (locale) => {
      const dict = await getDictionary(locale);

      render(await Page({ params: Promise.resolve({ locale }) }));

      const sectionOf = (name: string) =>
        screen.getByRole("heading", { level: 2, name }).closest("section")!;
      // Bands only: photos use `fill`, the dietary icons don't.
      const bandsIn = (name: string) =>
        sectionOf(name).querySelectorAll('img[data-nimg="fill"]');

      for (const [name, alt] of [
        [dict.draftBeers, dict.photoAlt.draftBanner],
        [dict.bottledBeers, dict.photoAlt.beerBanner],
        [dict.beerFlights, dict.photoAlt.flightBanner],
        [dict.drinks, dict.photoAlt.drinksBanner],
        [dict.dishes, dict.photoAlt.foodBanner],
      ] as const) {
        expect(bandsIn(name)).toHaveLength(1);
        const photo = bandsIn(name)[0]!;
        const heading = sectionOf(name).querySelector("h2")!;
        expect(photo.getAttribute("alt")).toBe(alt);
        expect(photo.getAttribute("loading")).toBe("lazy");
        // Above the heading, not behind it, at every screen size.
        expect(photo.parentElement?.contains(heading)).toBe(false);
        expect(photo.parentElement?.className).not.toContain("lg:hidden");
        expect(
          photo.compareDocumentPosition(heading) &
            Node.DOCUMENT_POSITION_FOLLOWING,
        ).toBeTruthy();
      }
      for (const name of [dict.appetizers, dict.sweets]) {
        expect(bandsIn(name)).toHaveLength(0);
      }
      expect(sectionOf(dict.draftBeers).id).toBe("beers");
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
    "explains both icons between the header and Draft beers (%s)",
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

describe("Menu page, a category without dishes", () => {
  it.each<Locale>(["en", "el"])(
    "shows the Wine intro and note with no list or prices (%s)",
    async (locale) => {
      const dict = await getDictionary(locale);

      render(await Page({ params: Promise.resolve({ locale }) }));

      const wine = screen
        .getByRole("heading", { level: 2, name: dict.wine })
        .closest("section")!;
      const text = Array.from(wine.querySelectorAll("p")).map(
        (p) => p.textContent,
      );
      expect(text).toEqual([dict.wineIntro, dict.wineNote]);
      expect(wine.querySelector("ul")).toBeNull();
      expect(wine.querySelectorAll('img[data-nimg="fill"]')).toHaveLength(1);
    },
  );
});

describe("Menu page, category nav", () => {
  it.each<Locale>(["en", "el"])(
    "links only to sections that exist (%s)",
    async (locale) => {
      const dict = await getDictionary(locale);

      const { container } = render(
        await Page({ params: Promise.resolve({ locale }) }),
      );

      const links = within(
        screen.getByRole("navigation", { name: dict.menuCategories }),
      ).getAllByRole("link");
      expect(links.length).toBeGreaterThan(0);
      for (const link of links) {
        const id = link.getAttribute("href")!.slice(1);
        expect(container.querySelector(`section#${id}`)).not.toBeNull();
      }
    },
  );
});
