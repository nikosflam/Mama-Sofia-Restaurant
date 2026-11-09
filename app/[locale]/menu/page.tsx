import menuData from "@/data/menu.json";
import { getDictionary, hasLocale, type Locale } from "@/lib/dictionaries";
import { notFound } from "next/navigation";
import type { Dish } from "@/types/menu";

type MenuSectionProps = {
  title: string;
  items: Dish[];
  locale: Locale;
  currencyFormatter: Intl.NumberFormat;
};

function MenuSection({
  title,
  items,
  locale,
  currencyFormatter,
}: MenuSectionProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section>
      <h2>{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <h3>{item.name[locale]}</h3>
            <p>{item.description[locale]}</p>
            <p>{currencyFormatter.format(item.price)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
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
  const drinks = menu.filter((item) => item.category === "drink");
  const dishes = menu.filter((item) => item.category === "dish");
  const currencyFormatter = new Intl.NumberFormat(
    locale === "el" ? "el-GR" : "en-GB",
    {
      style: "currency",
      currency: "EUR",
    },
  );

  return (
    <main>
      <h1>{dict.menu}</h1>
      <MenuSection
        title={dict.drinks}
        items={drinks}
        locale={locale}
        currencyFormatter={currencyFormatter}
      />
      <MenuSection
        title={dict.dishes}
        items={dishes}
        locale={locale}
        currencyFormatter={currencyFormatter}
      />
    </main>
  );
}
