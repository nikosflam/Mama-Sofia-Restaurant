import type { Locale } from "@/lib/dictionaries";

export function createCurrencyFormatter(locale: Locale) {
  return new Intl.NumberFormat(locale === "el" ? "el-GR" : "en-GB", {
    style: "currency",
    currency: "EUR",
  });
}
