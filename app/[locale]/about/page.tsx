import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/reveal";
import { familyStory, familyStoryMore, greekDishesIntro } from "@/data/about";
import { dishPhotos } from "@/data/dish-photos";
import menuData from "@/data/menu.json";
import { getDictionary, hasLocale } from "@/lib/dictionaries";
import { getLocalizedAlternates } from "@/lib/metadata";
import brothersCheers from "@/src/assets/images/staff-tasting-beer.jpg";
import { notFound } from "next/navigation";
import type { Dish } from "@/types/menu";

const featuredDishes = (menuData as Dish[]).filter((dish) => dish.featured);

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
    title: dictionary.about,
    description: dictionary.aboutDescription,
    alternates: getLocalizedAlternates(locale, "/about"),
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

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
      <h1 className="mb-8 text-center text-3xl sm:text-4xl md:text-5xl">
        {dict.about}
      </h1>
      <Reveal>
        <section className="grid gap-8 md:grid-cols-2">
          <Image
            src={brothersCheers}
            alt={dict.photoAlt.brothersCheers}
            placeholder="blur"
            loading="eager"
            fetchPriority="high"
            // From md: half of the 720px column, minus half of the 32px gap.
            sizes="(min-width: 768px) 344px, (min-width: 640px) calc(100vw - 3rem), calc(100vw - 2rem)"
            className="aspect-[3/4] w-full rounded-sm object-cover"
          />
          <div>
            <h2 className="mb-6 text-center font-heading text-2xl sm:text-3xl">
              {dict.ourStory}
            </h2>
            <div className="space-y-4 text-lg leading-relaxed">
              {familyStory[locale].map((paragraph, index) => (
                <p key={`family-story-${index}`}>{paragraph}</p>
              ))}
              {familyStoryMore[locale].map((paragraph, index) => (
                <p key={`family-story-more-${index}`}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>
      </Reveal>
      <Reveal>
        <section className="mt-12">
          <h2 className="mb-6 text-center font-heading text-2xl sm:text-3xl">
            {dict.greekDishes}
          </h2>
          <div className="space-y-4 text-lg leading-relaxed">
            {greekDishesIntro[locale].map((paragraph, index) => (
              <p key={`greek-dishes-intro-${index}`}>{paragraph}</p>
            ))}
          </div>
          <ul className="mt-8 grid gap-5 sm:grid-cols-3">
            {featuredDishes.map((dish) => (
              <li key={dish.id} className="text-center">
                <Image
                  // dish-photos.test.ts guarantees every featured dish has a photo.
                  src={dishPhotos[dish.id]!}
                  alt={dish.name[locale]}
                  placeholder="blur"
                  sizes="(min-width: 768px) 224px, 100vw"
                  className="mb-3 aspect-[4/3] w-full rounded-sm object-cover"
                />
                <h3 className="font-heading text-xl">{dish.name[locale]}</h3>
              </li>
            ))}
          </ul>
          <div className="mt-8 text-center">
            <Link
              href={`/${locale}/menu`}
              className="inline-flex rounded-sm bg-olive px-5 py-3 font-semibold text-sand hover:bg-olive/90 transition motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive focus-visible:ring-offset-2"
            >
              {dict.menuPreviewCta}
            </Link>
          </div>
        </section>
      </Reveal>
    </main>
  );
}
