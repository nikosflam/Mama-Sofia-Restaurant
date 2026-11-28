"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { i18n } from "@/lib/i18n";
import { site } from "@/lib/site";

type HeaderProps = {
  locale: string;
  mainNavigationLabel: string;
  menuLabel: string;
  chooseLanguageLabel: string;
};

const languageOptions = [
  { locale: "el", label: "EL" },
  { locale: "en", label: "EN" },
] as const;

const homeLinkInteractionClasses =
  "hover:text-sand focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal";

function getNavLinkClassName(
  isHome: boolean,
  classes: string,
  defaultFocusClasses: string,
) {
  return `${classes} rounded-sm focus-visible:outline-none focus-visible:ring-2 ${
    isHome ? homeLinkInteractionClasses : defaultFocusClasses
  }`;
}

export default function Header({
  locale,
  mainNavigationLabel,
  menuLabel,
  chooseLanguageLabel,
}: HeaderProps) {
  const pathname = usePathname() ?? `/${locale}`;
  const isHome = pathname === `/${locale}`;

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
    <header
      className={
        isHome
          ? "absolute inset-x-0 top-0 z-20 text-sand"
          : "w-full border-b border-black/10 bg-white text-charcoal"
      }
    >
      <nav
        aria-label={mainNavigationLabel}
        className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
      >
        <Link
          href={`/${locale}`}
          className={getNavLinkClassName(
            isHome,
            "font-heading text-xl font-bold tracking-tight",
            "focus-visible:ring-terracotta focus-visible:ring-offset-2",
          )}
        >
          {site.name}
        </Link>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <Link
            href={`/${locale}/menu`}
            className={getNavLinkClassName(
              isHome,
              "font-medium hover:underline",
              "focus-visible:ring-olive focus-visible:ring-offset-2",
            )}
          >
            {menuLabel}
          </Link>
          <a
            href={`tel:${site.phone.e164}`}
            className={getNavLinkClassName(
              isHome,
              "font-medium hover:underline",
              "focus-visible:ring-olive focus-visible:ring-offset-2",
            )}
          >
            {site.phone.display}
          </a>
          <div
            role="group"
            aria-label={chooseLanguageLabel}
            className="flex gap-3"
          >
            {languageOptions.map(({ locale: targetLocale, label }) => (
              <Link
                key={targetLocale}
                href={getLanguageHref(targetLocale)}
                lang={targetLocale}
                hrefLang={targetLocale}
                aria-current={locale === targetLocale ? "page" : undefined}
                className={getNavLinkClassName(
                  isHome,
                  "font-semibold hover:underline",
                  "focus-visible:ring-terracotta focus-visible:ring-offset-2",
                )}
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
