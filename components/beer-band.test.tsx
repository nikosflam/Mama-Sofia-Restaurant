// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { getDictionary, type Locale } from "@/lib/dictionaries";
import BeerBand from "./beer-band";

describe("Beer band", () => {
  it.each(["en", "el"] satisfies Locale[])(
    "shows the beer photo, a sentence and a link to the menu's beers (%s)",
    async (locale) => {
      const dict = await getDictionary(locale);

      render(<BeerBand locale={locale} dictionary={dict} />);

      expect(screen.getByRole("heading", { level: 2 }).textContent).toBe(
        dict.beerBandTitle,
      );
      expect(screen.getByText(dict.beerBandText)).toBeTruthy();
      const photo = screen.getByRole("img", { name: dict.photoAlt.beerBand });
      expect(photo.getAttribute("loading")).toBe("lazy");
      // next/image paints the blur as a background image on the <img> itself.
      expect(photo.style.backgroundImage).toContain("data:image");
      expect(
        screen
          .getByRole("link", { name: dict.beerBandCta })
          .getAttribute("href"),
      ).toBe(`/${locale}/menu#beers`);
    },
  );
});
