import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/lib/dictionaries";
import { getLocalizedAlternates } from "@/lib/metadata";
import OpeningHoursContent from "@/components/opening-hours-content";
import PageHero from "@/components/page-hero";
import Reveal from "@/components/reveal";
import { AddressIcon, HoursIcon, PhoneIcon } from "@/components/visit-us";
import { groupOpeningHours } from "@/lib/hours";
import { site } from "@/lib/site";
import terracePhoto from "@/src/assets/images/taverna-terrace.jpg";
import wineBottlesPhoto from "@/src/assets/images/wine-bottles.jpg";

const detailTitleClasses =
  "inline-flex items-center gap-2 font-heading text-2xl";

const detailLinkClasses =
  "rounded-sm underline underline-offset-4 hover:decoration-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) {
    notFound();
  }

  const dictionary = await getDictionary(locale);
  return {
    title: dictionary.reservationsTitle,
    description: dictionary.reservationsDescription,
    alternates: getLocalizedAlternates(locale, "/reservations"),
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) {
    notFound();
  }

  const dict = await getDictionary(locale);
  const hours = groupOpeningHours(site.openingHours, dict.weekdays);

  return (
    <main>
      <PageHero
        image={terracePhoto}
        alt={dict.photoAlt.aboutHeader}
        title={dict.reservationsTitle}
      />
      <section
        aria-labelledby="reservations-heading"
        className="bg-surface py-16 md:py-24"
      >
        <Reveal>
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
            <h2
              id="reservations-heading"
              className="text-balance font-heading text-3xl sm:text-4xl"
            >
              {dict.reservationsHeading}
            </h2>
            <div
              aria-hidden="true"
              className="mx-auto mt-4 h-1 w-16 rounded-full bg-accent"
            />
            <p className="mb-10 mt-6 text-lg">{dict.reservationsText}</p>
            <a
              href={site.bookingUrl[locale]}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-sm bg-accent px-5 py-3 font-semibold text-surface-alt hover:bg-accent/90 transition motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              {dict.bookTable}
              <span className="sr-only"> {dict.opensInNewTab}</span>
            </a>
            <p className="mt-4 text-sm text-ink-muted">{dict.bookingNote}</p>
            <p className="mt-6 flex flex-wrap items-center justify-center gap-2">
              <PhoneIcon />
              <span>{dict.reservationsCall}</span>{" "}
              <a
                href={`tel:${site.phone.e164}`}
                className={`whitespace-nowrap font-semibold ${detailLinkClasses}`}
              >
                {site.phone.display}
              </a>
            </p>
            <dl className="mt-12 grid gap-8 border-t border-ink/10 pt-10 sm:grid-cols-2">
              <div>
                <dt className={detailTitleClasses}>
                  <HoursIcon />
                  {dict.openingHours}
                </dt>
                <dd className="mt-2">
                  <OpeningHoursContent
                    summary={hours}
                    unavailableLabel={dict.hoursUnavailable}
                  />
                </dd>
              </div>
              <div>
                <dt className={detailTitleClasses}>
                  <AddressIcon />
                  {dict.address}
                </dt>
                <dd className="mt-2">
                  <span className="block text-balance">
                    {site.address[locale]}
                  </span>
                  <a
                    href={site.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-2 inline-block ${detailLinkClasses}`}
                  >
                    {dict.mapLink}
                    <span className="sr-only"> {dict.opensInNewTab}</span>
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </Reveal>
      </section>
      <section
        aria-labelledby="private-events-heading"
        className="bg-surface-muted py-16 md:py-24"
      >
        <Reveal>
          <div className="mx-auto grid max-w-5xl gap-8 px-4 sm:px-6 md:grid-cols-2 md:items-center md:gap-12">
            <Image
              src={wineBottlesPhoto}
              alt={dict.photoAlt.wineBanner}
              placeholder="blur"
              // Half the row minus half the gap; 464px once the container is full.
              sizes="(min-width: 1024px) 464px, (min-width: 768px) calc(50vw - 3rem), calc(100vw - 2rem)"
              className="aspect-[4/3] w-full rounded-sm object-cover"
            />
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
                {dict.privateEventsEyebrow}
              </p>
              <h2
                id="private-events-heading"
                className="mb-4 font-heading text-3xl sm:text-4xl"
              >
                {dict.privateEventsTitle}
              </h2>
              <p className="mb-8 text-lg">{dict.privateEventsText}</p>
              <Link
                href={`/${locale}/contact`}
                className="inline-flex rounded-sm bg-accent px-5 py-3 font-semibold text-surface-alt hover:bg-accent/90 transition motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface-muted"
              >
                {dict.privateEventsCta}
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
