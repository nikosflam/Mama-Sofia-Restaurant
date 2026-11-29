import type { Metadata } from "next";
import type { Locale } from "@/lib/dictionaries";

type LocalizedPath = "" | `/${string}`;

export function getLocalizedAlternates(
  locale: Locale,
  path: LocalizedPath,
): NonNullable<Metadata["alternates"]> {
  return {
    canonical: `/${locale}${path}`,
    languages: {
      el: `/el${path}`,
      en: `/en${path}`,
      "x-default": `/en${path}`,
    },
  };
}
