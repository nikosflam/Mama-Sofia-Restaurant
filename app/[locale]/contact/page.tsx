import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/lib/dictionaries";
import { getLocalizedAlternates } from "@/lib/metadata";
import ContactForm from "@/components/contact-form";
import OpeningHoursContent from "@/components/opening-hours-content";
import PhotoHeader from "@/components/photo-header";
import SocialLinks from "@/components/social-links";
import { groupOpeningHours } from "@/lib/hours";
import { site } from "@/lib/site";
import terracePhoto from "@/src/assets/images/taverna-terrace.jpg";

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
  // Props of a Client Component are serialized into the page, so pass only
  // the strings the form uses instead of the whole dictionary.
  const formText = {
    firstName: dict.firstName,
    lastName: dict.lastName,
    email: dict.email,
    phone: dict.phone,
    subject: dict.subject,
    message: dict.message,
    contactFormSubmit: dict.contactFormSubmit,
    contactFormSuccess: dict.contactFormSuccess,
    contactPrivacyNotice: dict.contactPrivacyNotice,
    contactErrors: dict.contactErrors,
    contactPrivacyLink: dict.contactPrivacyLink,
  };

  return (
    <main>
      <section className="bg-sand py-8 md:py-12">
        <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
          <PhotoHeader
            image={terracePhoto}
            alt={dict.photoAlt.contactHeader}
            aspectClassName="aspect-[3/2]"
            eager
          >
            <h1 className="mb-2 text-3xl sm:text-4xl md:text-5xl">
              {dict.contactTitle}
            </h1>
            <p>{dict.contactIntro}</p>
          </PhotoHeader>
        </div>
      </section>
      <section
        aria-labelledby="contact-form-heading"
        className="bg-white py-16 md:py-24"
      >
        <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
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
          <div className="mx-auto mt-12 max-w-xl text-center">
            <h2 className="mb-3 font-heading text-2xl sm:text-3xl">
              {dict.privateEventsTitle}
            </h2>
            <p>{dict.privateEventsText}</p>
            <a
              href={`tel:${site.phone.e164}`}
              className={`mt-3 inline-block font-semibold ${contactDetailLinkClasses}`}
            >
              {dict.privateEventsCall}: {site.phone.display}
            </a>
          </div>
          <SocialLinks
            opensInNewTabLabel={dict.opensInNewTab}
            className="mx-auto mt-12 w-fit"
            linkFocusClassName="focus-visible:ring-olive focus-visible:ring-offset-sand"
          />
        </div>
      </section>
    </main>
  );
}
