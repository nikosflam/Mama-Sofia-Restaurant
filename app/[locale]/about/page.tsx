import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/reveal";
import { familyStory, greekDishesIntro } from "@/data/about";
import { getDictionary, hasLocale } from "@/lib/dictionaries";
import { getLocalizedAlternates } from "@/lib/metadata";
import { notFound } from "next/navigation";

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
        <section>
          <h2 className="mb-6 text-center font-heading text-2xl sm:text-3xl">
            {dict.ourStory}
          </h2>
          <div className="space-y-4 text-lg leading-relaxed">
            {familyStory[locale].map((paragraph, index) => (
              <p key={`family-story-${index}`}>{paragraph}</p>
            ))}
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
