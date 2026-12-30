// @vitest-environment jsdom
import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { getDictionary } from "@/lib/dictionaries";
import { site } from "@/lib/site";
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
      bookingUrl={site.bookingUrl.en}
      reservationsLabel={dict.reservations}
      opensInNewTabLabel={dict.opensInNewTab}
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

  it("lists Home, About, Menu, Reservations and Contact in order", async () => {
    const dict = await renderHeader();
    const links = getPageLinks(dict);

    expect(links.map((link) => link.textContent)).toEqual([
      dict.footerHome,
      dict.about,
      dict.menu,
      `${dict.reservations} ${dict.opensInNewTab}`,
      dict.contact,
    ]);
    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "/en",
      "/en/about",
      "/en/menu",
      site.bookingUrl.en,
      "/en/contact",
    ]);
  });

  it.each([
    ["/en", 0],
    ["/en/about", 1],
    ["/en/menu", 2],
    ["/en/contact", 4],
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
      expect(header.className).toContain("text-on-dark");
      const logo = within(
        screen.getByRole("navigation", { name: dict.mainNavigation }),
      ).getAllByRole("link")[0]!;
      expect(logo.className).toContain("xl:uppercase");
      expect(logo.className).toContain("xl:-ml-16");
    },
  );

  it("stays a solid white bar on a page without a hero", async () => {
    mockPathname = "/en/privacy";
    await renderHeader();

    const header = screen.getByRole("banner");
    expect(header.className).toContain("bg-surface-alt");
    expect(header.className).not.toContain("absolute");
  });
});
