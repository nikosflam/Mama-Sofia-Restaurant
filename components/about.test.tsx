// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { aboutTeaser, familyStory } from "@/data/about";
import { getDictionary, type Locale } from "@/lib/dictionaries";
import About from "./about";

describe("About (Home section)", () => {
  it("does not show the family story, which now lives on the About page", async () => {
    const dict = await getDictionary("en");

    render(
      <About
        locale="en"
        dictionary={{
          about: dict.about,
          chooseBrother: dict.chooseBrother,
          meetTheFamily: dict.meetTheFamily,
        }}
      />,
    );

    for (const paragraph of familyStory.en) {
      expect(screen.queryByText(paragraph)).toBeNull();
    }
  });

  it.each(["en", "el"] satisfies Locale[])(
    "shows the teaser in %s",
    async (locale) => {
      const dict = await getDictionary(locale);

      render(
        <About
          locale={locale}
          dictionary={{
            about: dict.about,
            chooseBrother: dict.chooseBrother,
            meetTheFamily: dict.meetTheFamily,
          }}
        />,
      );

      expect(screen.getByText(aboutTeaser[locale])).toBeTruthy();
    },
  );

  it("links to the About page after the picker", async () => {
    const dict = await getDictionary("en");

    render(
      <About
        locale="en"
        dictionary={{
          about: dict.about,
          chooseBrother: dict.chooseBrother,
          meetTheFamily: dict.meetTheFamily,
        }}
      />,
    );

    const link = screen.getByRole("link", { name: dict.meetTheFamily });
    expect(link.getAttribute("href")).toBe("/en/about");
  });
});
