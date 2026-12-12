// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import eventsData from "@/data/events.json";
import { getDictionary, type Locale } from "@/lib/dictionaries";
import Events from "./events";

// The data has one event on 2026-10-31 and one on 2026-12-25.
const halloween = eventsData[0]!;
const christmas = eventsData[1]!;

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
