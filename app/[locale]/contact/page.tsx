import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/lib/dictionaries";
import { getLocalizedAlternates } from "@/lib/metadata";
import ContactForm from "@/components/contact-form";
import OpeningHoursContent from "@/components/opening-hours-content";
import PageHero from "@/components/page-hero";
import Reveal from "@/components/reveal";
import SocialLinks from "@/components/social-links";
import { AddressIcon, HoursIcon, PhoneIcon } from "@/components/visit-us";
import { groupOpeningHours } from "@/lib/hours";
import { site } from "@/lib/site";
import wineGlassesPhoto from "@/src/assets/images/wine-glasses.jpg";

const contactCardClasses =
  "rounded-md border border-ink/10 bg-surface-alt p-8 shadow-xl";

const contactCardTitleClasses =
  "inline-flex items-center gap-2 font-heading text-2xl";

const contactDetailLinkClasses =
  "rounded-sm underline underline-offset-4 hover:decoration-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface-alt";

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
    description: dictionary.contactDescription,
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
  // Props of a Client Component are serialized into the page, so pass only
  // the strings the form uses instead of the whole dictionary.
  const formText = {
    firstName: dict.firstName,
    lastName: dict.lastName,
    email: dict.email,
    phone: dict.phone,
    subject: dict.subject,
    message: dict.message,
    optional: dict.optional,
    contactFormSubmit: dict.contactFormSubmit,
    contactFormSuccess: dict.contactFormSuccess,
    contactPrivacyNotice: dict.contactPrivacyNotice,
    contactErrors: dict.contactErrors,
    contactPrivacyLink: dict.contactPrivacyLink,
  };

  return (
    <main>
      <PageHero
        image={wineGlassesPhoto}
        alt={dict.photoAlt.contactHeader}
        title={dict.contactTitle}
      />
      <Reveal>
        <section
          aria-labelledby="contact-form-heading"
          className="bg-surface-muted py-16 md:py-24"
        >
          <div className="mx-auto grid w-full max-w-6xl items-start gap-12 px-4 sm:px-6 md:grid-cols-2 md:gap-16">
            <div className="rounded-md border border-ink/10 bg-surface-alt p-6 shadow-xl sm:p-8">
              <h2
                id="contact-form-heading"
                className="mb-6 text-center font-heading text-2xl sm:text-3xl"
              >
                {dict.contactFormTitle}
              </h2>
              <ContactForm
                dictionary={formText}
                privacyHref={`/${locale}/privacy`}
              />
            </div>
            <div className="md:pt-24">
              <h2 className="mb-3 font-heading text-2xl sm:text-3xl">
                {dict.privateEventsTitle}
              </h2>
              <p>{dict.privateEventsText}</p>
            </div>
          </div>
        </section>
      </Reveal>
      <Reveal>
        <section
          aria-labelledby="contact-details-heading"
          className="border-t border-ink/10 bg-surface-muted py-16 text-ink md:py-24"
        >
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <h2
              id="contact-details-heading"
              className="mb-10 text-center font-heading text-3xl sm:text-4xl"
            >
              {dict.contactIntro}
            </h2>
            <dl className="mx-auto grid max-w-5xl gap-8 text-center sm:grid-cols-2 md:grid-cols-3">
              <div className={contactCardClasses}>
                <dt className={contactCardTitleClasses}>
                  <PhoneIcon />
                  {dict.phone}
                </dt>
                <dd className="mt-4">
                  <a
                    href={`tel:${site.phone.e164}`}
                    className={contactDetailLinkClasses}
                  >
                    {site.phone.display}
                  </a>
                </dd>
              </div>
              <div className={contactCardClasses}>
                <dt className={contactCardTitleClasses}>
                  <AddressIcon />
                  {dict.address}
                </dt>
                <dd className="mt-4">
                  <span className="block">{address}</span>
                  <a
                    href={site.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mx-auto mt-3 flex w-fit rounded-sm bg-accent px-4 py-2 font-semibold text-on-dark hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface-alt"
                  >
                    {dict.mapLink}
                    <span className="sr-only"> {dict.opensInNewTab}</span>
                  </a>
                </dd>
              </div>
              <div className={contactCardClasses}>
                <dt className={contactCardTitleClasses}>
                  <HoursIcon />
                  {dict.openingHours}
                </dt>
                <dd className="mt-4">
                  <OpeningHoursContent
                    summary={hours}
                    unavailableLabel={dict.hoursUnavailable}
                  />
                </dd>
              </div>
            </dl>
            <SocialLinks
              opensInNewTabLabel={dict.opensInNewTab}
              className="mx-auto mt-12 w-fit [&_a]:bg-accent"
              linkFocusClassName="focus-visible:ring-brand focus-visible:ring-offset-surface-muted"
            />
          </div>
        </section>
      </Reveal>
    </main>
  );
}
