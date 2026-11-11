"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { i18n } from "@/lib/i18n";

type HeaderProps = {
  locale: string;
  name: string;
  menuLabel: string;
};

const languageOptions = [
  { locale: "el", label: "EL" },
  { locale: "en", label: "EN" },
] as const;

export default function Header({ locale, name, menuLabel }: HeaderProps) {
  const pathname = usePathname() ?? `/${locale}`;

  function getLanguageHref(
    targetLocale: (typeof languageOptions)[number]["locale"],
  ) {
    const normalizedPathname =
      pathname === "/" ? "" : pathname.replace(/\/+$/, "");
    const segments = normalizedPathname.split("/");
    const currentLocale = segments[1] ?? "";

    if (i18n.locales.includes(currentLocale)) {
      segments[1] = targetLocale;
    } else {
      segments.splice(1, 0, targetLocale);
    }

    return segments.join("/") || `/${targetLocale}`;
  }

  return (
    <header className="w-full border-b border-black/10 bg-white">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
      >
        <Link
          href={`/${locale}`}
          className="font-heading text-xl font-bold tracking-tight"
        >
          {name}
        </Link>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <Link href={`/${locale}/menu`} className="font-medium hover:underline">
            {menuLabel}
          </Link>
          <a
            href="tel:+302241601754"
            className="font-medium hover:underline"
          >
            +30 2241 601754
          </a>
          <div aria-label="Choose language" className="flex gap-3">
            {languageOptions.map(({ locale: targetLocale, label }) => (
              <Link
                key={targetLocale}
                href={getLanguageHref(targetLocale)}
                lang={targetLocale}
                hrefLang={targetLocale}
                aria-current={locale === targetLocale ? "page" : undefined}
                className="font-semibold hover:underline"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
