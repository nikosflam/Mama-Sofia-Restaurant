import Link from "next/link";
import SocialLinks from "@/components/social-links";
import { groupOpeningHours } from "@/lib/hours";
import type { Locale } from "@/lib/dictionaries";
import { site, type Weekday } from "@/lib/site";

type FooterProps = {
  locale: Locale;
  dictionary: {
    allRightsReserved: string;
    footerCredit: string;
    contact: string;
    events: string;
    footerHome: string;
    footerLegal: string;
    footerNavigation: string;
    footerSitemap: string;
    footerSocial: string;
    mapLink: string;
    menu: string;
    opensInNewTab: string;
    phone: string;
    privacyTitle: string;
    visitUs: string;
    about: string;
    openingHours: string;
    hoursUnavailable: string;
    weekdays: Record<Weekday, string>;
  };
};

const footerLinkClasses =
  "rounded-sm underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal";

export default function Footer({ locale, dictionary }: FooterProps) {
  const year = new Date().getFullYear();
  const address = site.address[locale];
  const openingHours = groupOpeningHours(
    site.openingHours,
    dictionary.weekdays,
  );
  const sitemapLinks = [
    { href: `/${locale}`, label: dictionary.footerHome },
    { href: `/${locale}#about`, label: dictionary.about },
    { href: `/${locale}/menu`, label: dictionary.menu },
    { href: `/${locale}/contact`, label: dictionary.contact },
    { href: `/${locale}#visit-us`, label: dictionary.visitUs },
    { href: `/${locale}#events`, label: dictionary.events },
  ];

  return (
    <footer className="mt-auto bg-charcoal text-sand">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <section aria-labelledby="footer-contact-heading">
            <h2
              id="footer-contact-heading"
              className="font-heading text-2xl"
            >
              {site.name}
            </h2>
            <address className="mt-4 space-y-3 text-sm not-italic">
              <p>{address}</p>
              <p>
                <a
                  href={`tel:${site.phone.e164}`}
                  className={footerLinkClasses}
                >
                  <span className="font-semibold">{dictionary.phone}:</span>{" "}
                  {site.phone.display}
                </a>
              </p>
              <p>
                <a
                  href={site.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={footerLinkClasses}
                >
                  {dictionary.mapLink}
                  <span className="sr-only"> {dictionary.opensInNewTab}</span>
                </a>
              </p>
            </address>
            <div className="mt-4">
              <h3 className="font-semibold">{dictionary.openingHours}</h3>
              {openingHours.type === "none" ? (
                <p className="mt-1 text-sm">{dictionary.hoursUnavailable}</p>
              ) : openingHours.type === "range" ? (
                <p className="mt-1 text-sm">
                  {openingHours.days}: {openingHours.periods}
                </p>
              ) : (
                <ul className="mt-1 space-y-2 text-sm">
                  {openingHours.entries.map((entry) => (
                    <li key={entry.day}>
                      {entry.day}: {entry.periods}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          <section aria-labelledby="footer-sitemap-heading">
            <h2
              id="footer-sitemap-heading"
              className="mb-4 font-heading text-2xl"
            >
              {dictionary.footerSitemap}
            </h2>
            <nav aria-label={dictionary.footerNavigation}>
              <ul className="space-y-3 text-sm">
                {sitemapLinks.map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href} className={footerLinkClasses}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </section>

          <section aria-labelledby="footer-social-heading">
            <h2
              id="footer-social-heading"
              className="mb-4 font-heading text-2xl"
            >
              {dictionary.footerSocial}
            </h2>
            <SocialLinks
              opensInNewTabLabel={dictionary.opensInNewTab}
              linkFocusClassName="focus-visible:ring-sand focus-visible:ring-offset-charcoal"
            />
          </section>

          <section aria-labelledby="footer-legal-heading">
            <h2
              id="footer-legal-heading"
              className="mb-4 font-heading text-2xl"
            >
              {dictionary.footerLegal}
            </h2>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href={`/${locale}/privacy`} className={footerLinkClasses}>
                  {dictionary.privacyTitle}
                </Link>
              </li>
            </ul>
          </section>
        </div>
      </div>

      <div className="border-t border-sand/20">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © <time dateTime={`${year}`}>{year}</time> {site.name}.{" "}
            {dictionary.allRightsReserved}
          </p>
          <p>{dictionary.footerCredit}</p>
        </div>
      </div>
    </footer>
  );
}
