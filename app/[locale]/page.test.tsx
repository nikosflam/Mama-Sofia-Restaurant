// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { getDictionary } from "@/lib/dictionaries";
import Page from "./page";

// jsdom has neither matchMedia nor IntersectionObserver, and Reveal needs both.
class NoopIntersectionObserver {
  observe() {}
  disconnect() {}
}

beforeEach(() => {
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockReturnValue({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }),
  );
  vi.stubGlobal("IntersectionObserver", NoopIntersectionObserver);
});

describe("Home page", () => {
  it("orders the sections About, menu preview, reviews, Events, Visit Us", async () => {
    const dict = await getDictionary("en");

    render(await Page({ params: Promise.resolve({ locale: "en" }) }));

    const headings = screen
      .getAllByRole("heading", { level: 2 })
      .map((heading) => heading.textContent);

    expect(headings).toEqual([
      dict.about,
      dict.menuPreview,
      dict.reviewsTitle,
      dict.events,
      dict.visitUs,
    ]);
  });
});
