import Image from "next/image";
import type { SVGProps } from "react";
import OpeningHoursContent from "@/components/opening-hours-content";
import { groupOpeningHours } from "@/lib/hours";
import type { Locale } from "@/lib/dictionaries";
import { site, type Weekday } from "@/lib/site";
import clockTower from "@/src/assets/images/taverna-clock-tower.jpg";

const visitLinkClasses =
  "rounded-sm underline underline-offset-4 hover:decoration-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface";

const iconProps = {
  "aria-hidden": true,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: "h-5 w-5 shrink-0 text-accent",
} satisfies SVGProps<SVGSVGElement>;

export function PhoneIcon() {
  return (
    <svg {...iconProps}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export function AddressIcon() {
  return (
    <svg {...iconProps}>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function HoursIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}

const labelClasses = "inline-flex items-center gap-2 font-semibold";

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
          className="text-center font-heading text-3xl sm:text-4xl"
        >
          {dictionary.visitUs}
        </h2>
        <div
          aria-hidden="true"
          className="mx-auto mb-8 mt-4 h-0.5 w-16 bg-accent"
        />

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
              <dt className={labelClasses}>
                <PhoneIcon />
                {dictionary.phone}
              </dt>
              <dd className="mt-2">
                <a href={`tel:${site.phone.e164}`} className={visitLinkClasses}>
                  {site.phone.display}
                </a>
              </dd>
            </div>
            <div>
              <dt className={labelClasses}>
                <AddressIcon />
                {dictionary.address}
              </dt>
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
              <dt className={labelClasses}>
                <HoursIcon />
                {dictionary.openingHours}
              </dt>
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
