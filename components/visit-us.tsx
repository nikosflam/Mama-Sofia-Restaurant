import Image from "next/image";
import OpeningHoursContent from "@/components/opening-hours-content";
import { groupOpeningHours } from "@/lib/hours";
import type { Locale } from "@/lib/dictionaries";
import { site, type Weekday } from "@/lib/site";
import clockTower from "@/src/assets/images/taverna-clock-tower.jpg";

const visitLinkClasses =
  "rounded-sm underline underline-offset-4 hover:decoration-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface";

type VisitUsProps = {
  locale: Locale;
  dictionary: {
    visitUs: string;
    visitUsLandmark: string;
    phone: string;
    address: string;
    mapLink: string;
    opensInNewTab: string;
    openingHours: string;
    hoursUnavailable: string;
    weekdays: Record<Weekday, string>;
    photoAlt: { clockTower: string };
  };
};

export default function VisitUs({ locale, dictionary }: VisitUsProps) {
  const address = site.address[locale];
  const hours = groupOpeningHours(site.openingHours, dictionary.weekdays);

  return (
    <section
      id="visit-us"
      aria-labelledby="visit-us-heading"
      className="bg-surface py-12 text-ink md:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2
          id="visit-us-heading"
          className="mb-8 text-center font-heading text-3xl sm:text-4xl"
        >
          {dictionary.visitUs}
        </h2>

        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-[2fr_3fr] md:items-center">
          <Image
            src={clockTower}
            alt={dictionary.photoAlt.clockTower}
            placeholder="blur"
            // Two fifths of the row minus the gap (346px at full width); capped at 384px when stacked.
            sizes="(min-width: 944px) 346px, (min-width: 768px) calc(40vw - 2rem), (min-width: 416px) 384px, calc(100vw - 2rem)"
            className="mx-auto aspect-[4/5] w-full max-w-sm rounded-sm object-cover"
          />
          <dl className="grid gap-x-8 gap-y-6 text-center sm:grid-cols-2 md:grid-cols-1 md:text-left">
            <div>
              <dt className="font-semibold">{dictionary.phone}</dt>
              <dd className="mt-2">
                <a href={`tel:${site.phone.e164}`} className={visitLinkClasses}>
                  {site.phone.display}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-semibold">{dictionary.address}</dt>
              <dd className="mt-2">
                <span className="block">{dictionary.visitUsLandmark}</span>
                <span className="block">{address}</span>
                <a
                  href={site.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-2 inline-block ${visitLinkClasses}`}
                >
                  {dictionary.mapLink}
                  <span className="sr-only"> {dictionary.opensInNewTab}</span>
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-semibold">{dictionary.openingHours}</dt>
              <dd className="mt-2">
                <OpeningHoursContent
                  summary={hours}
                  unavailableLabel={dictionary.hoursUnavailable}
                />
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
