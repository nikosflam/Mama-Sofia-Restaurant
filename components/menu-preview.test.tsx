// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import menu from "@/data/menu.json";
import type { Locale } from "@/lib/dictionaries";
import type { Dish } from "@/types/menu";
import MenuPreview from "./menu-preview";

// The preview's own text is irrelevant here; only the item headings are checked.
const dictionary = {
  menuPreview: "Menu preview",
  menuPreviewDescription: "Description",
  menuPreviewCta: "See the full menu",
};

describe("MenuPreview", () => {
  it.each<Locale>(["en", "el"])(
    "shows exactly the featured menu items, in data order (%s)",
    (locale) => {
      const expected = (menu as Dish[])
        .filter((item) => item.featured)
        .map((item) => item.name[locale]);

      render(<MenuPreview locale={locale} dictionary={dictionary} />);

      const shown = screen
        .getAllByRole("heading", { level: 3 })
        .map((heading) => heading.textContent);
      expect(shown).toEqual(expected);
    },
  );

  it.each<Locale>(["en", "el"])(
    "gives every featured dish a photo with a blur placeholder (%s)",
    (locale) => {
      render(<MenuPreview locale={locale} dictionary={dictionary} />);

      for (const item of (menu as Dish[]).filter((d) => d.featured)) {
        const photo = screen.getByRole("img", { name: item.name[locale] });
        expect(photo.style.backgroundImage).toContain("data:image");
      }
    },
  );
});
