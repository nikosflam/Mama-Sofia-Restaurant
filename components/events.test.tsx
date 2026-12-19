// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getDictionary, type Locale } from "@/lib/dictionaries";
import type { Event } from "@/types/event";
import Events from "./events";

// Fixture events instead of the real data/events.json, so adding or removing
// an event there can't break these tests. vi.mock is hoisted above the
// imports, so the fixture it uses must be hoisted with vi.hoisted too.
const { halloween, christmas } = vi.hoisted(() => ({
  halloween: {
    id: "halloween",
    title: { en: "Halloween Party", el: "Πάρτι Halloween" },
    text: { en: "A Halloween party.", el: "Ένα πάρτι Halloween." },
    date: "2026-10-31",
  } satisfies Event,
  christmas: {
    id: "christmas",
    title: { en: "Christmas Celebration", el: "Χριστουγεννιάτικη γιορτή" },
    text: {
      en: "A Christmas celebration.",
      el: "Μια χριστουγεννιάτικη γιορτή.",
    },
    date: "2026-12-25",
  } satisfies Event,
}));

vi.mock("@/data/events.json", () => ({ default: [halloween, christmas] }));

async function renderEvents(today: string, locale: Locale = "en") {
  vi.setSystemTime(new Date(`${today}T12:00:00Z`));
  const dict = await getDictionary(locale);
  render(
    <Events
      locale={locale}
      title={dict.events}
      upcomingEvents={dict.upcomingEvents}
      pastEvents={dict.pastEvents}
      finished={dict.finished}
    />,
  );
  return dict;
}

function headings() {
  return screen
    .getAllByRole("heading")
    .map((heading) => [heading.tagName, heading.textContent]);
}

describe("Events", () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["Date"] });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it.each(["en", "el"] satisfies Locale[])(
    "heads both lists when there are upcoming and past events (%s)",
    async (locale) => {
      const dict = await renderEvents("2026-12-12", locale);

      expect(headings()).toEqual([
        ["H2", dict.events],
        ["H3", dict.upcomingEvents],
        ["H4", christmas.title[locale]],
        ["H3", dict.pastEvents],
        ["H4", halloween.title[locale]],
      ]);
    },
  );

  it("has no Upcoming heading when every event is upcoming", async () => {
    const dict = await renderEvents("2026-10-01");

    expect(headings()).toEqual([
      ["H2", dict.events],
      ["H3", halloween.title.en],
      ["H3", christmas.title.en],
    ]);
  });

  it("keeps only the Past heading when every event is over", async () => {
    const dict = await renderEvents("2027-01-01");

    expect(headings()).toEqual([
      ["H2", dict.events],
      ["H3", dict.pastEvents],
      ["H4", christmas.title.en],
      ["H4", halloween.title.en],
    ]);
  });
});
