import Link from "next/link";
import OpeningHoursContent from "@/components/opening-hours-content";
import SocialLinks from "@/components/social-links";
import { AddressIcon, HoursIcon, PhoneIcon } from "@/components/visit-us";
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
    reservations: string;
    visitUs: string;
    about: string;
    openingHours: string;
    hoursUnavailable: string;
    weekdays: Record<Weekday, string>;
  };
};

const footerLinkClasses =
  "rounded-sm underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-dark focus-visible:ring-offset-2 focus-visible:ring-offset-dark";

const footerHeadingClasses =
  "mb-6 font-heading text-2xl after:mt-3 after:block after:h-0.5 after:w-10 after:bg-accent";

// The accent red is too dark to read on `dark`, so it fills the badge and the icon is white.
const iconBadgeClasses =
  "flex size-9 shrink-0 items-center justify-center rounded-full bg-accent [&_svg]:size-4 [&_svg]:text-on-dark";

export default function Footer({ locale, dictionary }: FooterProps) {
  const year = new Date().getFullYear();
  const address = site.address[locale];
  const openingHours = groupOpeningHours(
    site.openingHours,
    dictionary.weekdays,
  );
  const sitemapLinks = [
    { href: `/${locale}`, label: dictionary.footerHome },
    { href: `/${locale}/about`, label: dictionary.about },
    { href: `/${locale}/menu`, label: dictionary.menu },
    { href: `/${locale}/reservations`, label: dictionary.reservations },
    { href: `/${locale}/contact`, label: dictionary.contact },
    { href: `/${locale}#visit-us`, label: dictionary.visitUs },
    { href: `/${locale}#events`, label: dictionary.events },
  ];

  return (
    <footer className="mt-auto border-t-4 border-accent bg-dark text-on-dark">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <section aria-labelledby="footer-contact-heading">
            <h2 id="footer-contact-heading" className={footerHeadingClasses}>
              {site.name}
            </h2>
            <address className="space-y-4 text-sm not-italic">
              <div className="flex gap-3">
                <span className={iconBadgeClasses}>
                  <AddressIcon />
                </span>
                <div className="space-y-1">
                  <p className="text-balance">{address}</p>
                  <p>
                    <a
                      href={site.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`underline ${footerLinkClasses}`}
                    >
                      {dictionary.mapLink}
                      <span className="sr-only">
                        {" "}
                        {dictionary.opensInNewTab}
                      </span>
                    </a>
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={iconBadgeClasses}>
                  <PhoneIcon />
                </span>
                <a
                  href={`tel:${site.phone.e164}`}
                  className={footerLinkClasses}
                >
                  <span className="font-semibold">{dictionary.phone}:</span>{" "}
                  {site.phone.display}
                </a>
              </div>
            </address>
            <div className="mt-4 flex gap-3">
              <span className={iconBadgeClasses}>
                <HoursIcon />
              </span>
              <div className="text-sm">
                <h3 className="text-base font-semibold">
                  {dictionary.openingHours}
                </h3>
                <div className="mt-1">
                  <OpeningHoursContent
                    summary={openingHours}
                    unavailableLabel={dictionary.hoursUnavailable}
                  />
                </div>
              </div>
            </div>
          </section>

          <section aria-labelledby="footer-sitemap-heading">
            <h2 id="footer-sitemap-heading" className={footerHeadingClasses}>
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
            <h2 id="footer-social-heading" className={footerHeadingClasses}>
              {dictionary.footerSocial}
            </h2>
            <SocialLinks
              opensInNewTabLabel={dictionary.opensInNewTab}
              className="[&_a]:bg-accent"
              linkFocusClassName="focus-visible:ring-on-dark focus-visible:ring-offset-dark"
            />
          </section>

          <section aria-labelledby="footer-legal-heading">
            <h2 id="footer-legal-heading" className={footerHeadingClasses}>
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

      <div className="border-t border-on-dark/20">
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
