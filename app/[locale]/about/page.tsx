import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BrotherTabs from "@/components/brother-tabs";
import PageHero from "@/components/page-hero";
import Reveal from "@/components/reveal";
import { familyStory, familyStoryMore } from "@/data/about";
import { getDictionary, hasLocale } from "@/lib/dictionaries";
import { getLocalizedAlternates } from "@/lib/metadata";
import brothersCheers from "@/src/assets/images/staff-tasting-beer.jpg";
import nightTablesPhoto from "@/src/assets/images/taverna-night-tables.jpg";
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
      <div className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6">
        <Reveal>
          <section
            aria-labelledby="our-story-heading"
            className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12"
          >
            <Image
              src={brothersCheers}
              alt={dict.photoAlt.brothersCheers}
              placeholder="blur"
              loading="eager"
              fetchPriority="high"
              // From lg: half of the 976px row minus half the gap. Below: max-w-md.
              sizes="(min-width: 1024px) 464px, (min-width: 480px) 448px, calc(100vw - 2rem)"
              className="mx-auto h-auto w-full max-w-md rounded-sm lg:max-w-none"
            />
            <div className="text-center">
              <h2
                id="our-story-heading"
                className="font-heading text-3xl sm:text-4xl"
              >
                {dict.ourStory}
              </h2>
              <p className="mt-3 text-xl uppercase tracking-wide text-accent">
                {dict.ourStoryEyebrow}
              </p>
              <div className="mt-6 space-y-4 leading-relaxed">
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
          <section className="mt-16">
            <h2 className="mb-6 text-center font-heading text-2xl sm:text-3xl">
              {dict.meetTheBrothers}
            </h2>
            <BrotherTabs locale={locale} label={dict.chooseBrother} />
          </section>
        </Reveal>
      </div>
      <section className="relative bg-dark py-24 text-center text-on-dark sm:py-32">
        <Image
          src={nightTablesPhoto}
          alt=""
          placeholder="blur"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-dark/70" />
        <Reveal>
          <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
            <h2 className="mb-4 text-balance font-heading text-3xl sm:text-4xl">
              {dict.aboutCtaTitle}
            </h2>
            <p className="mb-8 text-balance text-lg">{dict.aboutCtaText}</p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href={`/${locale}/reservations`}
                className="rounded-sm bg-accent px-5 py-3 font-semibold text-on-dark hover:bg-accent/90 transition motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-dark focus-visible:ring-offset-2 focus-visible:ring-offset-dark"
              >
                {dict.bookTable}
              </Link>
              <Link
                href={`/${locale}/menu`}
                className="rounded-sm border border-on-dark px-5 py-3 font-semibold text-on-dark hover:bg-on-dark/10 transition motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-dark focus-visible:ring-offset-2 focus-visible:ring-offset-dark"
              >
                {dict.heroCta}
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
