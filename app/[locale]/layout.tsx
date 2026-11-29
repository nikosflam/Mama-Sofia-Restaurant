import type { Metadata } from "next";
import { EB_Garamond, Inter } from "next/font/google";
import { notFound } from "next/navigation";
import Footer from "@/components/footer";
import Header from "@/components/header";
import { getDictionary, hasLocale } from "@/lib/dictionaries";
import { getLocalizedAlternates } from "@/lib/metadata";
import { site, siteUrl } from "@/lib/site";
import "../globals.css";
  
const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["greek", "latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["greek", "latin"],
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
          url: "/AnessisHeroOpenGraph.jpg",
          width: 1200,
          height: 629,
          alt: dictionary.heroImageAlt,
        },
      ],
    },
    alternates: getLocalizedAlternates(locale, ""),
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
      className={`${ebGaramond.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-sand text-charcoal font-body">
        <Header
          locale={locale}
          mainNavigationLabel={dictionary.mainNavigation}
          menuLabel={dictionary.menu}
          contactLabel={dictionary.contact}
          chooseLanguageLabel={dictionary.chooseLanguage}
          openMenu={dictionary.openMenu}
          closeMenu={dictionary.closeMenu}
        />
        {children}
        <Footer
          locale={locale}
          dictionary={dictionary}
        />
      </body>
    </html>
  );
}
