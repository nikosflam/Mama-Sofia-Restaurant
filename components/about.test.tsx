// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { familyStory } from "@/data/about";
import { getDictionary } from "@/lib/dictionaries";
import About from "./about";

describe("About (Home section)", () => {
  it("does not show the family story, which now lives on the About page", async () => {
    const dict = await getDictionary("en");

    render(
      <About
        locale="en"
        dictionary={{ about: dict.about, chooseBrother: dict.chooseBrother }}
      />,
    );

    for (const paragraph of familyStory.en) {
      expect(screen.queryByText(paragraph)).toBeNull();
    }
  });
});
