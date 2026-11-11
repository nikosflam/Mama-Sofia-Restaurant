import type { Metadata } from "next";
import { EB_Garamond,Inter } from "next/font/google";
import Header from "@/components/header";
import { getDictionary } from "@/lib/dictionaries";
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
  title: "Mama Sofia Anessis",
  description: "Drinks by Mama Sofia Anessis",
};

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  const dictionary = await getDictionary(locale);

  return (
    <html
      lang={locale}
      className={`${ebGaramond.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-sand text-charcoal font-body">
        <Header
          locale={locale}
          name={dictionary.name}
          menuLabel={dictionary.menu}
        />
        {children}
      </body>
    </html>
  );
}
