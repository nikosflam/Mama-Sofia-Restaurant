import type { Metadata } from "next";
import { Fragment } from "react";
import PhotoHeader from "@/components/photo-header";
import menuData from "@/data/menu.json";
import { createCurrencyFormatter } from "@/lib/currency";
import { getDictionary, hasLocale, type Locale } from "@/lib/dictionaries";
import { getLocalizedAlternates } from "@/lib/metadata";
import { notFound } from "next/navigation";
import Image, { type StaticImageData } from "next/image";
import veganIcon from "@/src/assets/icons/vegan.svg";
import vegetarianIcon from "@/src/assets/icons/vegetarian.svg";
import foodPhoto from "@/src/assets/images/clay-pot-dish.jpg";
import beerPhoto from "@/src/assets/images/craft-beer-lineup.jpg";
import cocktailPhoto from "@/src/assets/images/cocktail-peach-pitcher.jpg";
import tablePhoto from "@/src/assets/images/food-spread-pizza.jpg";
import winePhoto from "@/src/assets/images/wine-bottles.jpg";
import type { Dietary, Dish } from "@/types/menu";

const dietaryIcons: Record<Dietary, StaticImageData> = {
  vegetarian: vegetarianIcon,
  vegan: veganIcon,
};

type MenuSectionProps = {
  title: string;
  items: Dish[];
  locale: Locale;
  currencyFormatter: Intl.NumberFormat;
  dietaryLabels: Record<Dietary, string>;
  id?: string;
  band?: { image: StaticImageData; alt: string };
  // For a category with copy instead of dishes (wine).
  intro?: string;
  note?: string;
};

function MenuSection({
  title,
  items,
  locale,
  currencyFormatter,
  dietaryLabels,
  id,
  band,
  intro,
  note,
}: MenuSectionProps) {
  if (items.length === 0 && !intro) {
    return null;
  }

  return (
    <section id={id} className="mb-14">
      {band && (
        <div className="relative mb-8 aspect-[3/1] overflow-hidden rounded-sm">
          <Image
            src={band.image}
            alt={band.alt}
            fill
            sizes="(min-width: 768px) 720px, (min-width: 640px) calc(100vw - 3rem), calc(100vw - 2rem)"
            placeholder="blur"
            className="object-cover"
          />
        </div>
      )}
      {/* EB Garamond comes from the global h2 rule in globals.css. */}
      <h2 className="text-center text-2xl sm:text-3xl md:text-4xl">{title}</h2>
      {/* A short decorative rule; aria-hidden keeps it out of screen readers. */}
      <span
        aria-hidden="true"
        className="mx-auto mt-3 mb-8 block h-0.5 w-16 bg-terracotta"
      ></span>
      {intro && <p className="text-sm sm:text-base md:text-lg">{intro}</p>}
      {items.length > 0 && (
        <ul className="space-y-6">
          {items.map((item) => (
            <li key={item.id}>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-lg sm:text-xl md:text-2xl">
                  {item.name[locale]}
                  {item.dietary?.map((flag) => (
                    <Fragment key={flag}>
                      {/* A real space, so the name and label aren't read as one
                        word. */}{" "}
                      <Image
                        src={dietaryIcons[flag]}
                        alt={dietaryLabels[flag]}
                        width={20}
                        height={20}
                        // Tailwind makes images block; this keeps it on the line.
                        className="ms-1 inline-block size-5"
                      />
                    </Fragment>
                  ))}
                </h3>
                <p className="shrink-0 text-sm sm:text-base md:text-lg">
                  {currencyFormatter.format(item.price)}
                </p>
              </div>
              <p className="mt-1 text-sm sm:text-base md:text-lg">
                {item.description[locale]}
              </p>
            </li>
          ))}
        </ul>
      )}
      {note && <p className="mt-4 text-sm sm:text-base md:text-lg">{note}</p>}
    </section>
  );
}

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
    title: dictionary.menu,
    alternates: getLocalizedAlternates(locale, "/menu"),
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) {
    notFound();
  }
  const dict = await getDictionary(locale);
  const menu = menuData as Dish[];
  // Array order is the order of the sections on the page.
  const sections: (Pick<
    MenuSectionProps,
    "title" | "id" | "band" | "intro" | "note"
  > & {
    category: Dish["category"];
  })[] = [
    {
      category: "beer",
      title: dict.beers,
      id: "beers",
      band: { image: beerPhoto, alt: dict.photoAlt.beerBanner },
    },
    {
      category: "drink",
      title: dict.drinks,
      band: { image: cocktailPhoto, alt: dict.photoAlt.drinksBanner },
    },
    { category: "appetizer", title: dict.appetizers },
    {
      category: "dish",
      title: dict.dishes,
      band: { image: foodPhoto, alt: dict.photoAlt.foodBanner },
    },
    { category: "burger", title: dict.burgers },
    { category: "pizza", title: dict.pizza },
    { category: "salad", title: dict.salads },
    { category: "kids", title: dict.kidsMenu },
    { category: "sweet", title: dict.sweets },
    {
      category: "wine",
      title: dict.wine,
      intro: dict.wineIntro,
      note: dict.wineNote,
      band: { image: winePhoto, alt: dict.photoAlt.wineBanner },
    },
  ];
  const currencyFormatter = createCurrencyFormatter(locale);

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 lg:max-w-6xl">
      <div className="mb-8">
        <PhotoHeader
          image={tablePhoto}
          alt={dict.photoAlt.menuHeader}
          aspectClassName="aspect-video lg:aspect-[3/1]"
          eager
          // From lg the column is max-w-6xl (1152px) minus its padding.
          sizes="(min-width: 1152px) 1104px, (min-width: 1024px) calc(100vw - 3rem), (min-width: 768px) 720px, (min-width: 640px) calc(100vw - 3rem), calc(100vw - 2rem)"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl">{dict.menu}</h1>
        </PhotoHeader>
      </div>
      {/* Only the header photo is wide; the text keeps a readable column. */}
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-sm">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {Object.entries(dietaryIcons).map(([flag, icon]) => (
              <li key={flag} className="flex items-center gap-2">
                <Image
                  src={icon}
                  alt=""
                  width={20}
                  height={20}
                  className="size-5"
                />
                {dict.dietary[flag as Dietary]}
              </li>
            ))}
          </ul>
          <p className="mt-2">{dict.askAboutAllergens}</p>
        </div>
        {sections.map(({ category, title, id, band, intro, note }) => (
          <MenuSection
            key={category}
            id={id}
            band={band}
            intro={intro}
            note={note}
            title={title}
            items={menu.filter((item) => item.category === category)}
            locale={locale}
            currencyFormatter={currencyFormatter}
            dietaryLabels={dict.dietary}
          />
        ))}
      </div>
    </main>
  );
}
