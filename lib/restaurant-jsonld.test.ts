import { describe, expect, it } from "vitest";
import { getRestaurantJsonLd } from "./restaurant-jsonld";
import { site } from "./site";

describe("getRestaurantJsonLd", () => {
  it("is built from site.ts, with 11:00-23:00 mapped to every day", () => {
    const data = getRestaurantJsonLd("el");

    expect(data).toMatchObject({
      "@type": "Restaurant",
      name: site.name,
      inLanguage: "el",
      telephone: site.phone.e164,
      address: site.address.el,
      sameAs: site.socialUrls.map(({ url }) => url),
    });
    expect(data.openingHoursSpecification).toEqual(
      [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ].map((dayOfWeek) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek,
        opens: "11:00",
        closes: "23:00",
      })),
    );
  });
});
