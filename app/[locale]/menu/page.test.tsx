// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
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
});
