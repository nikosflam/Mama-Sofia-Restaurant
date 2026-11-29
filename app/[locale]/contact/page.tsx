import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/lib/dictionaries";
import { getLocalizedAlternates } from "@/lib/metadata";
import OpeningHoursContent from "@/components/opening-hours-content";
import SocialLinks from "@/components/social-links";
import { groupOpeningHours } from "@/lib/hours";
import { site } from "@/lib/site";

const contactFieldClasses =
  "w-full rounded-sm border border-charcoal/30 bg-white px-3 py-2 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2 focus-visible:ring-offset-white";
const contactDetailLinkClasses =
  "rounded-sm underline underline-offset-4 hover:decoration-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive focus-visible:ring-offset-2 focus-visible:ring-offset-sand";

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
    title: dictionary.contactTitle,
    alternates: getLocalizedAlternates(locale, "/contact"),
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
  const address = site.address[locale];

  return (
    <main>
      <section className="bg-sand py-16 md:py-24">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <h1 className="mb-4 text-center text-3xl sm:text-4xl md:text-5xl">
            {dict.contactTitle}
          </h1>
          <p className="text-center">{dict.contactIntro}</p>
        </div>
      </section>
      <section
        aria-labelledby="contact-form-heading"
        className="bg-white py-16 md:py-24"
      >
        <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
          <h2
            id="contact-form-heading"
            className="mb-3 text-center font-heading text-2xl sm:text-3xl"
          >
            {dict.contactFormTitle}
          </h2>
          <p id="contact-form-note" className="mb-6 text-center">
            {dict.contactFormComingSoon}
          </p>
          <form
            aria-describedby="contact-form-note"
            className="grid gap-5 sm:grid-cols-2"
          >
            <div>
              <label
                htmlFor="contact-firstname"
                className="mb-1 block font-medium"
              >
                {dict.firstName}
              </label>
              <input
                id="contact-firstname"
                name="firstname"
                type="text"
                autoComplete="given-name"
                maxLength={50}
                required
                className={contactFieldClasses}
              />
            </div>
            <div>
              <label
                htmlFor="contact-lastname"
                className="mb-1 block font-medium"
              >
                {dict.lastName}
              </label>
              <input
                id="contact-lastname"
                name="lastname"
                type="text"
                autoComplete="family-name"
                maxLength={50}
                required
                className={contactFieldClasses}
              />
            </div>
            <div>
              <label
                htmlFor="contact-email"
                className="mb-1 block font-medium"
              >
                {dict.email}
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={254}
                required
                className={contactFieldClasses}
              />
            </div>
            <div>
              <label
                htmlFor="contact-phone"
                className="mb-1 block font-medium"
              >
                {dict.phone}
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                className={contactFieldClasses}
              />
            </div>
            <div className="sm:col-span-2">
              <label
                htmlFor="contact-subject"
                className="mb-1 block font-medium"
              >
                {dict.subject}
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                maxLength={120}
                className={contactFieldClasses}
              />
            </div>
            <div className="sm:col-span-2">
              <label
                htmlFor="contact-message"
                className="mb-1 block font-medium"
              >
                {dict.message}
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={6}
                maxLength={2000}
                required
                className={contactFieldClasses}
              />
            </div>
            <div className="sm:col-span-2">
              <button
                type="button"
                aria-disabled="true"
                className="cursor-not-allowed rounded-sm bg-terracotta px-5 py-3 font-semibold text-white opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-charcoal focus-visible:ring-offset-2 focus-visible:ring-offset-white"
              >
                {dict.contactFormSubmit}
              </button>
              <p className="mt-4 text-sm">{dict.contactPrivacyNotice}</p>
            </div>
          </form>
        </div>
      </section>
      <section
        aria-label={dict.contactTitle}
        className="bg-sand py-16 text-charcoal md:py-24"
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <dl className="mx-auto grid max-w-4xl gap-x-8 gap-y-6 text-center sm:grid-cols-2 md:grid-cols-3">
            <div>
              <dt className="font-semibold">{dict.phone}</dt>
              <dd className="mt-2">
                <a
                  href={`tel:${site.phone.e164}`}
                  className={contactDetailLinkClasses}
                >
                  {site.phone.display}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-semibold">{dict.address}</dt>
              <dd className="mt-2">
                <span className="block">{address}</span>
                <a
                  href={site.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mx-auto mt-3 flex w-fit rounded-sm bg-terracotta px-4 py-2 font-semibold text-sand hover:bg-terracotta/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive focus-visible:ring-offset-2 focus-visible:ring-offset-sand"
                >
                  {dict.mapLink}
                  <span className="sr-only"> {dict.opensInNewTab}</span>
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-semibold">{dict.openingHours}</dt>
              <dd className="mt-2">
                <OpeningHoursContent
                  summary={hours}
                  unavailableLabel={dict.hoursUnavailable}
                />
              </dd>
            </div>
          </dl>
          <SocialLinks
            className="mx-auto mt-12 w-fit"
            linkFocusClassName="focus-visible:ring-olive focus-visible:ring-offset-sand"
          />
        </div>
      </section>
    </main>
  );
}