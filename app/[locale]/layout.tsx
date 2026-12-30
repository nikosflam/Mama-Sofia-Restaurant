import type { Metadata } from "next";
import { EB_Garamond, Inter } from "next/font/google";
import { notFound } from "next/navigation";
import BeerCursor from "@/components/beer-cursor";
import Footer from "@/components/footer";
import Header from "@/components/header";
import { getDictionary, hasLocale } from "@/lib/dictionaries";
import { getRestaurantJsonLd } from "@/lib/restaurant-jsonld";
import { site, siteUrl } from "@/lib/site";
import "../globals.css";

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) {
    notFound();
  }

  const dictionary = await getDictionary(locale);
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: dictionary.title,
      template: `%s | ${dictionary.title}`,
    },
    description: dictionary.description,
    openGraph: {
      title: dictionary.title,
      description: dictionary.description,
      locale: locale === "el" ? "el_GR" : "en_US",
      siteName: site.name,
      type: "website",
      images: [
        {
          url: "/anessis-hero-open-graph.jpg",
          width: 1200,
          height: 629,
          alt: dictionary.heroImageAlt,
        },
      ],
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale: requestedLocale } = await params;
  if (!hasLocale(requestedLocale)) {
    notFound();
  }

  const locale = requestedLocale;
  const dictionary = await getDictionary(locale);

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${ebGaramond.variable} ${inter.variable} h-full antialiased motion-safe:scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-surface text-ink font-body">
        <script
          type="application/ld+json"
          // "<" is escaped so no value can close the script tag early.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getRestaurantJsonLd(locale)).replace(
              /</g,
              "\\u003c",
            ),
          }}
        />
        <Header
          locale={locale}
          mainNavigationLabel={dictionary.mainNavigation}
          homeLabel={dictionary.footerHome}
          aboutLabel={dictionary.about}
          menuLabel={dictionary.menu}
          contactLabel={dictionary.contact}
          bookingUrl={site.bookingUrl[locale]}
          reservationsLabel={dictionary.reservations}
          opensInNewTabLabel={dictionary.opensInNewTab}
          chooseLanguageLabel={dictionary.chooseLanguage}
          openMenu={dictionary.openMenu}
          closeMenu={dictionary.closeMenu}
        />
        {children}
        <Footer locale={locale} dictionary={dictionary} />
        {/* Never move inside a transformed element: it is `position: fixed`. */}
        <BeerCursor />
      </body>
    </html>
  );
}
