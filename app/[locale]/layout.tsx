import type { Metadata } from "next";
import { EB_Garamond,Inter } from "next/font/google";
import { notFound } from "next/navigation";
import Footer from "@/components/footer";
import Header from "@/components/header";
import { getDictionary, hasLocale } from "@/lib/dictionaries";
import { site } from "@/lib/site";
import "../globals.css";
  
const ebGaramond = EB_Garamond({
    variable: "--font-eb-garamond",
  subsets: ["greek", "latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["greek", "latin"],
});

export const metadata: Metadata = {
  title: site.name,
  description: `Drinks by ${site.name}`,
};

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
