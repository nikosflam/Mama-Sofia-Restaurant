"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { i18n } from "@/lib/i18n";
import { site } from "@/lib/site";

type HeaderProps = {
  locale: string;
  mainNavigationLabel: string;
  homeLabel: string;
  aboutLabel: string;
  menuLabel: string;
  contactLabel: string;
  bookingUrl: string;
  reservationsLabel: string;
  opensInNewTabLabel: string;
  chooseLanguageLabel: string;
  openMenu: string;
  closeMenu: string;
};

const languageOptions = [
  { locale: "el", label: "EL" },
  { locale: "en", label: "EN" },
] as const;

const homeLinkInteractionClasses =
  "focus-visible:ring-surface-alt focus-visible:ring-offset-2 focus-visible:ring-offset-dark";
const homePanelLinkInteractionClasses =
  "md:text-on-dark focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface-alt md:focus-visible:ring-surface-alt md:focus-visible:ring-offset-dark";
const mobileNavSeparatorClasses =
  "border-b border-ink/15 pb-3 md:border-b-0 md:pb-0";

function getNavLinkClassName(
  overPhoto: boolean,
  classes: string,
  defaultFocusClasses: string,
  homeFocusClasses = homeLinkInteractionClasses,
) {
  return `${classes} rounded-sm focus-visible:outline-none focus-visible:ring-2 ${
    overPhoto ? homeFocusClasses : defaultFocusClasses
  }`;
}

export default function Header({
  locale,
  mainNavigationLabel,
  homeLabel,
  aboutLabel,
  menuLabel,
  contactLabel,
  bookingUrl,
  reservationsLabel,
  opensInNewTabLabel,
  chooseLanguageLabel,
  openMenu: openMenuLabel,
  closeMenu: closeMenuLabel,
}: HeaderProps) {
  const pathname = usePathname() ?? `/${locale}`;
  const isHome = pathname === `/${locale}`;
  // Pages that start with a PageHero: the header floats over the photo.
  const hasHero = ["about", "menu", "contact"].some(
    (page) => pathname === `/${locale}/${page}`,
  );
  const overPhoto = isHome || hasHero;
  const pageLinks = [
    { href: `/${locale}`, label: homeLabel },
    { href: `/${locale}/about`, label: aboutLabel },
    { href: `/${locale}/menu`, label: menuLabel },
    { href: bookingUrl, label: reservationsLabel, newTab: true },
    { href: `/${locale}/contact`, label: contactLabel },
  ];
  const [open, setOpen] = useState(false);
  const previousPathname = useRef(pathname);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (previousPathname.current === pathname) {
      return;
    }

    previousPathname.current = pathname;
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) {
      return;
    }

    const scrollY = window.scrollY;
    const previousBodyPosition = document.body.style.position;
    const previousBodyTop = document.body.style.top;
    const previousBodyWidth = document.body.style.width;
    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";
    document.body.style.overflow = "hidden";

    // The overlay only blocks the mouse. inert also removes the page behind
    // the menu from the Tab order and from screen readers.
    const background = document.querySelectorAll<HTMLElement>(
      "body > main, body > footer",
    );
    background.forEach((element) => {
      element.inert = true;
    });

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      background.forEach((element) => {
        element.inert = false;
      });
      document.body.style.overflow = previousBodyOverflow;
      document.body.style.position = previousBodyPosition;
      document.body.style.top = previousBodyTop;
      document.body.style.width = previousBodyWidth;
      window.scrollTo(0, scrollY);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      return;
    }

    if (wasOpen.current) {
      wasOpen.current = false;
      menuButtonRef.current?.focus();
    }
  }, [open]);

  function closeMenu() {
    setOpen(false);
  }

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
        overPhoto
          ? "absolute inset-x-0 top-0 z-20 text-on-dark"
          : "w-full border-b border-ink/10 bg-surface-alt text-ink"
      }
    >
      <nav
        aria-label={mainNavigationLabel}
        className={`mx-auto max-w-6xl px-4 py-4 sm:px-6 md:flex md:items-center md:justify-between ${
          overPhoto ? "md:pb-16 md:pt-4" : ""
        }`}
      >
        <div className="flex items-center justify-between">
          <Link
            href={`/${locale}`}
            onClick={closeMenu}
            // The logo sits under the overlay while the menu is open.
            inert={open}
            className={getNavLinkClassName(
              overPhoto,
              `font-heading text-xl font-bold tracking-tight ${
                overPhoto ? "xl:-ml-16 xl:text-3xl xl:uppercase" : ""
              }`,
              "focus-visible:ring-accent focus-visible:ring-offset-2",
            )}
          >
            {site.name}
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((isOpen) => !isOpen)}
            className={
              open
                ? "fixed right-4 top-4 z-40 inline-flex h-10 w-10 items-center justify-center rounded-sm text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:right-6 md:hidden"
                : getNavLinkClassName(
                    overPhoto,
                    "inline-flex h-10 w-10 items-center justify-center md:hidden",
                    "focus-visible:ring-brand focus-visible:ring-offset-2",
                  )
            }
          >
            <span className="sr-only">
              {open ? closeMenuLabel : openMenuLabel}
            </span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="h-6 w-6"
            >
              <path
                d={open ? "M6 6l12 12M18 6L6 18" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>
        </div>

        {open && (
          <div
            aria-hidden="true"
            onClick={closeMenu}
            className="fixed inset-0 z-20 bg-dark/40 md:hidden"
          />
        )}

        <div
          id="mobile-menu"
          className={`fixed inset-y-0 right-0 z-30 flex w-72 max-w-[85vw] flex-col gap-3 overflow-y-auto bg-surface-alt px-6 pb-4 pt-20 text-sm text-ink shadow-xl transition-[transform,translate,visibility] duration-300 motion-reduce:transition-none ${
            open ? "visible translate-x-0" : "invisible translate-x-full"
          } ${
            overPhoto ? "md:gap-x-5 xl:gap-x-8 xl:text-lg" : "md:gap-x-5"
          } md:static md:mt-0 md:w-auto md:max-w-none md:flex-row md:items-center md:gap-y-2 md:overflow-visible md:bg-transparent md:px-0 md:py-0 md:pt-0 md:text-inherit md:shadow-none md:transition-none md:visible md:translate-x-0`}
        >
          {pageLinks.map(({ href, label, newTab }) => {
            const isCurrent = pathname === href;

            return (
              <Link
                key={href}
                href={href}
                target={newTab ? "_blank" : undefined}
                rel={newTab ? "noopener noreferrer" : undefined}
                onClick={closeMenu}
                aria-current={isCurrent ? "page" : undefined}
                className={getNavLinkClassName(
                  overPhoto,
                  `relative font-medium after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:origin-left after:bg-current after:transition-transform after:duration-300 motion-safe:after:scale-x-0 motion-safe:hover:after:scale-x-100 motion-reduce:after:opacity-0 motion-reduce:hover:after:opacity-100 ${mobileNavSeparatorClasses} ${
                    isCurrent
                      ? "underline decoration-2 underline-offset-8 after:hidden"
                      : ""
                  } ${overPhoto ? "xl:uppercase" : ""}`,
                  "focus-visible:ring-brand focus-visible:ring-offset-2",
                  homePanelLinkInteractionClasses,
                )}
              >
                {label}
                {newTab && (
                  <span className="sr-only"> {opensInNewTabLabel}</span>
                )}
              </Link>
            );
          })}
          <div
            role="group"
            aria-label={chooseLanguageLabel}
            className={`flex gap-3 ${mobileNavSeparatorClasses}`}
          >
            {languageOptions.map(({ locale: targetLocale, label }) => (
              <Link
                key={targetLocale}
                href={getLanguageHref(targetLocale)}
                onClick={closeMenu}
                lang={targetLocale}
                hrefLang={targetLocale}
                aria-current={locale === targetLocale ? "page" : undefined}
                className={getNavLinkClassName(
                  overPhoto,
                  "font-semibold hover:underline",
                  "focus-visible:ring-accent focus-visible:ring-offset-2",
                  homePanelLinkInteractionClasses,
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
