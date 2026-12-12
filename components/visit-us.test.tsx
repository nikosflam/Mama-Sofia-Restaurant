// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { getDictionary, type Locale } from "@/lib/dictionaries";
import VisitUs from "./visit-us";

async function renderVisitUs(locale: Locale) {
  const dict = await getDictionary(locale);
  render(<VisitUs locale={locale} dictionary={dict} />);
  return dict;
}

describe("Visit Us", () => {
  it.each(["en", "el"] satisfies Locale[])(
    "starts the address with the landmark sentence (%s)",
    async (locale) => {
      const dict = await renderVisitUs(locale);

      const details = screen.getByText(dict.address, {
        selector: "dt",
      }).nextElementSibling;

      expect(details?.firstElementChild?.textContent).toBe(
        dict.visitUsLandmark,
      );
    },
  );

  it.each(["en", "el"] satisfies Locale[])(
    "shows the Clock Tower photo, lazy with a blur placeholder (%s)",
    async (locale) => {
      const dict = await renderVisitUs(locale);

      const photo = screen.getByRole("img", {
        name: dict.photoAlt.clockTower,
      });

      expect(photo.getAttribute("loading")).toBe("lazy");
      // next/image paints the blur as a background image on the <img> itself.
      expect(photo.style.backgroundImage).toContain("data:image");
    },
  );

  // The parity test only proves the key exists; this proves it names the landmark.
  it("names the Clock Tower in both languages", async () => {
    const en = await getDictionary("en");
    const el = await getDictionary("el");

    expect(en.visitUsLandmark).toContain("Clock Tower");
    expect(en.visitUsLandmark).toContain("Roloi");
    expect(el.visitUsLandmark).toContain("Ρολόι");
  });
});
