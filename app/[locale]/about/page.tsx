import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BrotherTabs from "@/components/brother-tabs";
import PageHero from "@/components/page-hero";
import Reveal from "@/components/reveal";
import { familyStory, familyStoryMore, greekDishesIntro } from "@/data/about";
import { getDictionary, hasLocale } from "@/lib/dictionaries";
import { getLocalizedAlternates } from "@/lib/metadata";
import brothersCheers from "@/src/assets/images/staff-tasting-beer.jpg";
import terracePhoto from "@/src/assets/images/taverna-terrace.jpg";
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
    <main>
      <PageHero
        image={terracePhoto}
        alt={dict.photoAlt.aboutHeader}
        title={dict.about}
      />
      <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
        <Reveal>
          <section
            aria-label={dict.ourStory}
            className="grid gap-8 md:grid-cols-2"
          >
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
              {dict.meetTheFamily}
            </h2>
            <BrotherTabs locale={locale} label={dict.chooseBrother} />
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
                className="inline-flex rounded-sm bg-accent px-5 py-3 font-semibold text-on-dark hover:bg-accent/90 transition motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
              >
                {dict.menuPreviewCta}
              </Link>
            </div>
          </section>
        </Reveal>
      </div>
    </main>
  );
}
