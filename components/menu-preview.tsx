import Image from "next/image";
import Link from "next/link";
import { dishPhotos } from "@/data/dish-photos";
import menuData from "@/data/menu.json";
import { createCurrencyFormatter } from "@/lib/currency";
import type { Locale } from "@/lib/dictionaries";
import type { Dish } from "@/types/menu";

type MenuPreviewProps = {
  locale: Locale;
  dictionary: {
    menuPreview: string;
    menuPreviewDescription: string;
    menuPreviewCta: string;
  };
};

const previewItems = (menuData as Dish[]).filter((item) => item.featured);

export default function MenuPreview({ locale, dictionary }: MenuPreviewProps) {
  if (previewItems.length === 0) {
    return null;
  }

  const currencyFormatter = createCurrencyFormatter(locale);

  return (
    <section id="menu-preview" className="bg-surface-muted py-12 md:py-16">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <header className="mb-8 text-center sm:mb-10">
          <h2 className="font-heading text-3xl sm:text-4xl">
            {dictionary.menuPreview}
          </h2>
          <p className="mt-2">{dictionary.menuPreviewDescription}</p>
        </header>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {previewItems.map((item) => (
            <li
              key={item.id}
              className="rounded-sm border border-ink-muted/20 bg-surface p-6 text-center"
            >
              <Image
                // dish-photos.test.ts guarantees every featured dish has a photo.
                src={dishPhotos[item.id]!}
                alt={item.name[locale]}
                placeholder="blur"
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="mb-4 aspect-[4/3] w-full rounded-sm object-cover"
              />
              <h3 className="font-heading text-xl sm:text-2xl">
                {item.name[locale]}
              </h3>
              <p className="mt-2">{item.description[locale]}</p>
              <p className="mt-4 font-semibold">
                {currencyFormatter.format(item.price)}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-8 text-center">
          <Link
            href={`/${locale}/menu`}
            className="inline-flex rounded-sm bg-accent px-5 py-3 font-semibold text-on-dark hover:bg-accent/90 transition motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface-muted"
          >
            {dictionary.menuPreviewCta}
          </Link>
        </div>
      </div>
    </section>
  );
}
