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
    <section className="30 mb-10">
      <h2 className="mb-8 text-center text-3xl border-b border-wood/30 pb-2">{title}</h2>
      <ul className="space-y-6">
        {items.map((item) => (
          <li key={item.id}>
  <div className="flex items-baseline justify-between gap-4">
    <h3 className="text-xl">{item.name[locale]}</h3>
    <p className="shrink-0">{currencyFormatter.format(item.price)}</p>
  </div>
  <p className="mt-1 text-sm">{item.description[locale]}</p>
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
    <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
      <h1 className="mb-8 text-center text-4xl">{dict.menu}</h1>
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
