// @vitest-environment jsdom
import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { getDictionary } from "@/lib/dictionaries";
import Header from "./header";

let mockPathname = "/en";

vi.mock("next/navigation", () => ({
  usePathname: () => mockPathname,
}));

async function renderHeader() {
  const dict = await getDictionary("en");

  render(
    <Header
      locale="en"
      mainNavigationLabel={dict.mainNavigation}
      homeLabel={dict.footerHome}
      aboutLabel={dict.about}
      menuLabel={dict.menu}
      contactLabel={dict.contact}
      chooseLanguageLabel={dict.chooseLanguage}
      openMenu={dict.openMenu}
      closeMenu={dict.closeMenu}
    />,
  );

  return dict;
}

function getPageLinks(dict: Awaited<ReturnType<typeof renderHeader>>) {
  const nav = screen.getByRole("navigation", { name: dict.mainNavigation });
  const panel = nav.querySelector<HTMLElement>("#mobile-menu")!;

  return within(panel)
    .getAllByRole("link")
    .filter((link) => !link.hasAttribute("hreflang"));
}

describe("Header", () => {
  beforeEach(() => {
    mockPathname = "/en";
  });

  it("lists Home, About, Menu and Contact in order", async () => {
    const dict = await renderHeader();
    const links = getPageLinks(dict);

    expect(links.map((link) => link.textContent)).toEqual([
      dict.footerHome,
      dict.about,
      dict.menu,
      dict.contact,
    ]);
    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "/en",
      "/en/about",
      "/en/menu",
      "/en/contact",
    ]);
  });

  it("has no phone link", async () => {
    await renderHeader();

    expect(document.querySelector('a[href^="tel:"]')).toBeNull();
  });

  it.each([
    ["/en", 0],
    ["/en/about", 1],
    ["/en/menu", 2],
    ["/en/contact", 3],
  ])("marks only the matching link as current on %s", async (path, index) => {
    mockPathname = path;
    const dict = await renderHeader();
    const links = getPageLinks(dict);

    links.forEach((link, i) => {
      expect(link.getAttribute("aria-current")).toBe(
        i === index ? "page" : null,
      );
    });
  });

  it("marks no page link as current on /en/privacy", async () => {
    mockPathname = "/en/privacy";
    const dict = await renderHeader();

    for (const link of getPageLinks(dict)) {
      expect(link.getAttribute("aria-current")).toBeNull();
    }
  });

  it.each(["about", "menu", "contact"])(
    "floats over the photo on /en/%s with the large uppercase logo, as on Home",
    async (page) => {
      mockPathname = `/en/${page}`;
      const dict = await renderHeader();

      const header = screen.getByRole("banner");
      expect(header.className).toContain("absolute");
      expect(header.className).toContain("text-sand");
      const logo = within(
        screen.getByRole("navigation", { name: dict.mainNavigation }),
      ).getAllByRole("link")[0]!;
      expect(logo.className).toContain("md:uppercase");
      expect(logo.className).toContain("md:-ml-6");
    },
  );

  it("stays a solid white bar on a page without a hero", async () => {
    mockPathname = "/en/privacy";
    await renderHeader();

    const header = screen.getByRole("banner");
    expect(header.className).toContain("bg-white");
    expect(header.className).not.toContain("absolute");
  });
});
