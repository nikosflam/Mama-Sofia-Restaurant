import type { LocalizedText } from "@/types/menu";

export const siteUrl = "https://mama-sofia.vercel.app";

export type Weekday =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";

export type OpeningHours = {
  day: Weekday;
  periods: {
    opensAt: string;
    closesAt: string;
  }[];
};

export type SocialId = "instagram" | "untappd" | "tripadvisor";

type SocialUrl = {
  id: SocialId;
  url: string;
};

export const site = {
  name: "Mama Sofia Anessis",
  phone: {
    e164: "+302241024469",
    display: "+30 2241 024469",
  },
  address: {
    en: "28 Orfeos Street, Old Town, Rhodes 85 100",
    el: "Οδός Ορφέως 28, Παλιά Πόλη, Ρόδος 85 100",
  } satisfies LocalizedText,
  mapUrl:
    "https://www.google.gr/maps/place/%CE%9C%CE%B1%CE%BC%CE%AC+%CE%A3%CE%BF%CF%86%CE%AF%CE%B1/@36.4436104,28.2226686,15z/data=!4m6!3m5!1s0x149561e95418823d:0x50e3a1d86a6377bb!8m2!3d36.4441769!4d28.2235168!16s%2Fg%2F1tfdv71t?entry=ttu&g_ep=EgoyMDI2MTEwOS4wIKXMDSoASAFQAw%3D%3D",
  // i-host names English "eng", not "en".
  bookingUrl: {
    en: "https://www.i-host.gr/Reservations/New?restaurant=463&channel=website&lang=eng",
    el: "https://www.i-host.gr/Reservations/New?restaurant=463&channel=website&lang=el",
  } satisfies LocalizedText,
  // The place id comes from Google's Place ID Finder. It is not the hex id
  // inside mapUrl.
  googleReviewUrl:
    "https://search.google.com/local/writereview?placeid=ChIJPYIYVOlhlRQRu3djatih41A",
  socialUrls: [
    {
      id: "instagram",
      url: "https://www.instagram.com/mama_sofiarestaurant/?hl=en",
    },
    { id: "untappd", url: "https://untappd.com/v/beerokouto/11943164" },
    {
      id: "tripadvisor",
      url: "https://www.tripadvisor.com/Restaurant_Review-g635613-d24994169-Reviews-Mama_Sofia_Restaurant-Rhodes_Town_Rhodes_Dodecanese_South_Aegean.html",
    },
  ] satisfies SocialUrl[],
  openingHours: [
    { day: "monday", periods: [{ opensAt: "11:00", closesAt: "23:00" }] },
    { day: "tuesday", periods: [{ opensAt: "11:00", closesAt: "23:00" }] },
    { day: "wednesday", periods: [{ opensAt: "11:00", closesAt: "23:00" }] },
    { day: "thursday", periods: [{ opensAt: "11:00", closesAt: "23:00" }] },
    { day: "friday", periods: [{ opensAt: "11:00", closesAt: "23:00" }] },
    { day: "saturday", periods: [{ opensAt: "11:00", closesAt: "23:00" }] },
    { day: "sunday", periods: [{ opensAt: "11:00", closesAt: "23:00" }] },
  ] satisfies OpeningHours[],
};
