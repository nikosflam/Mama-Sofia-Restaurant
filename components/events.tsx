import Image from "next/image";
import eventsData from "@/data/events.json";
import type { Locale } from "@/lib/dictionaries";
import type { Event } from "@/types/event";

type EventsProps = {
  finished: string;
  locale: Locale;
  pastEvents: string;
  title: string;
  upcomingEvents: string;
};

const events = eventsData as Event[];

function getTodayInAthens(): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Athens",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const getPart = (type: "year" | "month" | "day") => {
    const value = parts.find((part) => part.type === type)?.value;
    if (!value) {
      throw new Error(`Unable to determine ${type} in the Europe/Athens date.`);
    }
    return value;
  };

  return `${getPart("year")}-${getPart("month")}-${getPart("day")}`;
}

type EventCardProps = {
  centered?: boolean;
  dateFormatter: Intl.DateTimeFormat;
  event: Event;
  finished: string;
  locale: Locale;
  past?: boolean;
  underSubheading?: boolean;
};

function EventCard({
  dateFormatter,
  event,
  finished,
  locale,
  past = false,
  centered = false,
  underSubheading = false,
}: EventCardProps) {
  const Heading = underSubheading ? "h4" : "h3";

  return (
    <li
      className={`rounded-sm border border-ink-muted/20 bg-surface p-6 ${
        past ? "text-ink-muted" : "border-t-4 border-t-accent text-ink"
      } ${centered ? "md:col-span-2 md:mx-auto md:w-full md:max-w-xl" : ""}`}
    >
      <div className={`grid gap-6 ${event.photo ? "md:grid-cols-3" : ""}`}>
        {event.photo && (
          <div className="flex justify-center md:col-span-1">
            <Image
              src={event.photo}
              alt={event.photoAlt[locale]}
              width={event.photoWidth}
              height={event.photoHeight}
              sizes="160px"
              className="mx-auto h-auto max-h-48 w-auto md:max-h-96 max-w-full rounded-sm"
            />
          </div>
        )}
        <div className={event.photo ? "md:col-span-2" : ""}>
          <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
            <Heading className="font-heading text-xl sm:text-2xl">
              {event.title[locale]}
            </Heading>
            {past && (
              <span className="shrink-0 rounded-sm bg-accent px-2 py-1 text-sm font-semibold text-on-dark">
                {finished}
              </span>
            )}
          </div>
          <time
            dateTime={event.date}
            className={`mt-2 block ${past ? "" : "text-accent"}`}
          >
            {dateFormatter.format(new Date(`${event.date}T00:00:00.000Z`))}
          </time>
          <p className="mt-3">{event.text[locale]}</p>
        </div>
      </div>
    </li>
  );
}

export default function Events({
  finished,
  locale,
  pastEvents: pastEventsTitle,
  title,
  upcomingEvents: upcomingEventsTitle,
}: EventsProps) {
  const todayInAthens = getTodayInAthens();
  const upcomingEvents = events
    .filter((event) => event.date >= todayInAthens)
    .sort((first, second) => first.date.localeCompare(second.date));
  const pastEvents = events
    .filter((event) => event.date < todayInAthens)
    .sort((first, second) => second.date.localeCompare(first.date))
    .slice(0, 3);

  if (upcomingEvents.length === 0 && pastEvents.length === 0) {
    return null;
  }

  const hasBothLists = upcomingEvents.length > 0 && pastEvents.length > 0;
  // Side by side each list gets one column; a list on its own gets two.
  const listClasses = hasBothLists ? "grid gap-6" : "grid gap-6 md:grid-cols-2";
  const subheadingClasses =
    "mb-6 text-center font-heading text-2xl sm:text-3xl";

  const dateFormatter = new Intl.DateTimeFormat(locale, {
    dateStyle: "long",
    timeZone: "UTC",
  });

  return (
    <section id="events" className="bg-surface-muted py-12 md:py-16">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <h2 className="text-center font-heading text-3xl sm:text-4xl">
          {title}
        </h2>
        <div
          aria-hidden="true"
          className="mx-auto mb-8 mt-4 h-0.5 w-16 bg-accent"
        />
        <div
          className={
            hasBothLists
              ? "grid gap-x-6 gap-y-10 md:grid-cols-2 md:items-start"
              : undefined
          }
        >
          {upcomingEvents.length > 0 && (
            <div>
              {hasBothLists && (
                <h3 className={subheadingClasses}>{upcomingEventsTitle}</h3>
              )}
              <ul className={listClasses}>
                {upcomingEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    dateFormatter={dateFormatter}
                    event={event}
                    finished={finished}
                    locale={locale}
                    centered={!hasBothLists && upcomingEvents.length === 1}
                    underSubheading={hasBothLists}
                  />
                ))}
              </ul>
            </div>
          )}
          {pastEvents.length > 0 && (
            <div>
              <h3
                className={`${subheadingClasses} ${hasBothLists ? "" : "mt-10"}`}
              >
                {pastEventsTitle}
              </h3>
              <ul className={listClasses}>
                {pastEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    dateFormatter={dateFormatter}
                    event={event}
                    finished={finished}
                    locale={locale}
                    centered={!hasBothLists && pastEvents.length === 1}
                    past
                    underSubheading
                  />
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
