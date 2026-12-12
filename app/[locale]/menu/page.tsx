import type { Metadata } from "next";
import PhotoHeader from "@/components/photo-header";
import menuData from "@/data/menu.json";
import { createCurrencyFormatter } from "@/lib/currency";
import { getDictionary, hasLocale, type Locale } from "@/lib/dictionaries";
import { getLocalizedAlternates } from "@/lib/metadata";
import { notFound } from "next/navigation";
import type { StaticImageData } from "next/image";
import beerPhoto from "@/src/assets/images/craft-beer-lineup.jpg";
import tablePhoto from "@/src/assets/images/food-spread-pizza.jpg";
import type { Dish } from "@/types/menu";

type MenuSectionProps = {
  title: string;
  items: Dish[];
  locale: Locale;
  currencyFormatter: Intl.NumberFormat;
  id?: string;
  photo?: { image: StaticImageData; alt: string };
};

function MenuSection({
  title,
  items,
  locale,
  currencyFormatter,
  id,
  photo,
}: MenuSectionProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section id={id} className="mb-10">
      {photo ? (
        <div className="mb-8">
          <PhotoHeader
            image={photo.image}
            alt={photo.alt}
            aspectClassName="aspect-[3/1]"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl">{title}</h2>
          </PhotoHeader>
        </div>
      ) : (
        <h2 className="mb-8 border-b border-wood/30 pb-2 text-center text-2xl sm:text-3xl md:text-4xl">
          {title}
        </h2>
      )}
      <ul className="space-y-6">
        {items.map((item) => (
          <li key={item.id}>
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-lg sm:text-xl md:text-2xl">
                {item.name[locale]}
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
  const sections: (Pick<MenuSectionProps, "title" | "id" | "photo"> & {
    category: Dish["category"];
  })[] = [
    {
      category: "beer",
      title: dict.beers,
      id: "beers",
      photo: { image: beerPhoto, alt: dict.photoAlt.beerBanner },
    },
    { category: "drink", title: dict.drinks },
    { category: "appetizer", title: dict.appetizers },
    { category: "dish", title: dict.dishes },
    { category: "burger", title: dict.burgers },
    { category: "pizza", title: dict.pizza },
    { category: "salad", title: dict.salads },
    { category: "kids", title: dict.kidsMenu },
    { category: "sweet", title: dict.sweets },
  ];
  const currencyFormatter = createCurrencyFormatter(locale);

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
      <div className="mb-8">
        <PhotoHeader
          image={tablePhoto}
          alt={dict.photoAlt.menuHeader}
          aspectClassName="aspect-video"
          eager
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl">{dict.menu}</h1>
        </PhotoHeader>
      </div>
      {sections.map(({ category, title, id, photo }) => (
        <MenuSection
          key={category}
          id={id}
          photo={photo}
          title={title}
          items={menu.filter((item) => item.category === category)}
          locale={locale}
          currencyFormatter={currencyFormatter}
        />
      ))}
    </main>
  );
}
