import { groupOpeningHours } from "@/lib/hours";
import type { Locale } from "@/lib/dictionaries";
import { site, type Weekday } from "@/lib/site";

const visitLinkClasses =
  "rounded-sm underline underline-offset-4 hover:decoration-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand focus-visible:ring-offset-2 focus-visible:ring-offset-olive";

type VisitUsProps = {
  locale: Locale;
  dictionary: {
    visitUs: string;
    phone: string;
    address: string;
    mapLink: string;
    openingHours: string;
    hoursUnavailable: string;
    weekdays: Record<Weekday, string>;
  };
};

export default function VisitUs({ locale, dictionary }: VisitUsProps) {
  const address = site.address[locale];
  const hours = groupOpeningHours(site.openingHours, dictionary.weekdays);

  return (
    <section
      id="visit-us"
      aria-labelledby="visit-us-heading"
      className="bg-olive py-16 text-sand md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2
          id="visit-us-heading"
          className="mb-8 text-center font-heading text-3xl sm:text-4xl"
        >
          {dictionary.visitUs}
        </h2>

        <dl className="mx-auto grid max-w-4xl gap-x-8 gap-y-6 text-center sm:grid-cols-2 md:grid-cols-3">
          <div>
            <dt className="font-semibold">{dictionary.phone}</dt>
            <dd className="mt-2">
              <a
                href={`tel:${site.phone.e164}`}
                className={visitLinkClasses}
              >
                {site.phone.display}
              </a>
            </dd>
          </div>
          <div>
            <dt className="font-semibold">{dictionary.address}</dt>
            <dd className="mt-2">
              <span>{address}</span>
              <a
                href={site.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-2 inline-block ${visitLinkClasses}`}
              >
                {dictionary.mapLink}
              </a>
            </dd>
          </div>
          <div>
            <dt className="font-semibold">{dictionary.openingHours}</dt>
            <dd className="mt-2">
              {hours.type === "none" ? (
                dictionary.hoursUnavailable
              ) : hours.type === "range" ? (
                <>
                  {hours.days}: {hours.periods}
                </>
              ) : (
                <ul className="space-y-1">
                  {hours.entries.map((entry) => (
                    <li key={entry.day}>
                      {entry.day}: {entry.periods}
                    </li>
                  ))}
                </ul>
              )}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
