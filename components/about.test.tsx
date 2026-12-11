// @vitest-environment jsdom
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { aboutTeaser, brothers, familyStory } from "@/data/about";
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

  describe("brother tabs", () => {
    async function renderAbout() {
      const dict = await getDictionary("en");
      const props = {
        locale: "en" as const,
        dictionary: {
          about: dict.about,
          chooseBrother: dict.chooseBrother,
          meetTheFamily: dict.meetTheFamily,
        },
      };
      render(<About {...props} />);
      return { dict, props };
    }

    it("shows a tablist with one tab per brother, Dimitris selected", async () => {
      const { dict } = await renderAbout();

      const tablist = screen.getByRole("tablist", { name: dict.chooseBrother });
      const tabs = within(tablist).getAllByRole("tab");

      expect(tabs.map((tab) => tab.textContent)).toEqual([
        "Dimitris",
        "Sotiris",
      ]);
      expect(tabs[0]?.getAttribute("aria-selected")).toBe("true");
      expect(tabs[1]?.getAttribute("aria-selected")).toBe("false");
      expect(document.querySelector("[aria-pressed]")).toBeNull();
    });

    it("links each tab to its own panel and back", async () => {
      await renderAbout();

      const tabs = screen.getAllByRole("tab");
      const panels = screen.getAllByRole("tabpanel");

      expect(panels).toHaveLength(2);
      tabs.forEach((tab, index) => {
        expect(tab.getAttribute("aria-controls")).toBe(panels[index]?.id);
        expect(panels[index]?.getAttribute("aria-labelledby")).toBe(tab.id);
      });
    });

    it("renders both stories in the server HTML", async () => {
      const { props } = await renderAbout();

      const html = renderToString(<About {...props} />);

      for (const brother of brothers) {
        expect(html).toContain(brother.name);
        expect(html).toContain(brother.story.en[0]?.replace(/'/g, "&#x27;"));
      }
    });

    it("switches the visible panel when a tab is clicked", async () => {
      const user = userEvent.setup();
      await renderAbout();
      const [dimitrisTab, sotirisTab] = screen.getAllByRole("tab");
      const [dimitrisPanel, sotirisPanel] = screen.getAllByRole("tabpanel");

      await user.click(sotirisTab!);

      expect(sotirisTab?.getAttribute("aria-selected")).toBe("true");
      expect(dimitrisTab?.getAttribute("aria-selected")).toBe("false");
      expect(sotirisPanel?.hasAttribute("inert")).toBe(false);
      expect(dimitrisPanel?.hasAttribute("inert")).toBe(true);
    });

    it("moves focus and selection with ArrowRight/ArrowLeft, wrapping", async () => {
      const user = userEvent.setup();
      await renderAbout();
      const [dimitrisTab, sotirisTab] = screen.getAllByRole("tab");

      dimitrisTab?.focus();
      await user.keyboard("{ArrowRight}");
      expect(document.activeElement).toBe(sotirisTab);
      expect(sotirisTab?.getAttribute("aria-selected")).toBe("true");

      await user.keyboard("{ArrowRight}");
      expect(document.activeElement).toBe(dimitrisTab);
      expect(dimitrisTab?.getAttribute("aria-selected")).toBe("true");

      await user.keyboard("{ArrowLeft}");
      expect(document.activeElement).toBe(sotirisTab);
      expect(sotirisTab?.getAttribute("aria-selected")).toBe("true");
    });

    it("jumps to the last and first tab with End and Home", async () => {
      const user = userEvent.setup();
      await renderAbout();
      const [dimitrisTab, sotirisTab] = screen.getAllByRole("tab");

      dimitrisTab?.focus();
      await user.keyboard("{End}");
      expect(document.activeElement).toBe(sotirisTab);
      expect(sotirisTab?.getAttribute("aria-selected")).toBe("true");

      await user.keyboard("{Home}");
      expect(document.activeElement).toBe(dimitrisTab);
      expect(dimitrisTab?.getAttribute("aria-selected")).toBe("true");
    });

    it("keeps only the selected tab in the Tab order", async () => {
      const user = userEvent.setup();
      await renderAbout();
      const [dimitrisTab, sotirisTab] = screen.getAllByRole("tab");

      expect(dimitrisTab?.tabIndex).toBe(0);
      expect(sotirisTab?.tabIndex).toBe(-1);

      await user.click(sotirisTab!);

      expect(dimitrisTab?.tabIndex).toBe(-1);
      expect(sotirisTab?.tabIndex).toBe(0);
    });

    it("makes only the selected panel focusable", async () => {
      const user = userEvent.setup();
      await renderAbout();
      const [dimitrisPanel, sotirisPanel] = screen.getAllByRole("tabpanel");

      expect(dimitrisPanel?.getAttribute("tabindex")).toBe("0");
      expect(sotirisPanel?.hasAttribute("tabindex")).toBe(false);

      await user.click(screen.getByRole("tab", { name: "Sotiris" }));

      expect(dimitrisPanel?.hasAttribute("tabindex")).toBe(false);
      expect(sotirisPanel?.getAttribute("tabindex")).toBe("0");
    });
  });
});
