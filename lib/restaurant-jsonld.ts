import type { Locale } from "@/lib/dictionaries";
import { site, siteUrl } from "@/lib/site";

// schema.org Restaurant, built only from site.ts so the details live in one place.
export function getRestaurantJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: site.name,
    url: `${siteUrl}/${locale}`,
    inLanguage: locale,
    telephone: site.phone.e164,
    address: site.address[locale],
    hasMap: site.mapUrl,
    sameAs: site.socialUrls.map(({ url }) => url),
    // One entry per period, so a day with a lunch and a dinner shift works too.
    openingHoursSpecification: site.openingHours.flatMap(({ day, periods }) =>
      periods.map(({ opensAt, closesAt }) => ({
        "@type": "OpeningHoursSpecification",
        // schema.org names days "Monday", not "monday".
        dayOfWeek: day.charAt(0).toUpperCase() + day.slice(1),
        opens: opensAt,
        closes: closesAt,
      })),
    ),
  };
}
