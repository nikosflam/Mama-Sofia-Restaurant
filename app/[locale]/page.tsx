import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/lib/dictionaries";
import BeerBand from "@/components/beer-band";
import Events from "@/components/events";
import MenuPreview from "@/components/menu-preview";
import OurStoryTeaser from "@/components/our-story-teaser";
import Reveal from "@/components/reveal";
import Reviews from "@/components/reviews";
import SocialLinks from "@/components/social-links";
import VisitUs from "@/components/visit-us";
import { getLocalizedAlternates } from "@/lib/metadata";
import { site } from "@/lib/site";
import heroImage from "@/public/anessis-hero-front.jpg";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) {
    notFound();
  }

  return {
    alternates: getLocalizedAlternates(locale, ""),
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
      <section className="relative min-h-[max(320px,100svh)] overflow-hidden sm:min-h-[420px] lg:min-h-[100svh]">
        <Image
          src={heroImage}
          alt={dict.heroImageAlt}
          placeholder="blur"
          fill
          className="object-cover max-sm:object-[44%_50%] motion-safe:animate-hero-zoom"
          loading="eager"
          fetchPriority="high"
          quality={60}
          // On phones the photo is cropped from the sides: it is drawn 2.7x as
          // wide as the full-screen hero is tall, far wider than the screen.
          sizes="(max-width: 639px) 270vh, 100vw"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-linear-to-b from-dark/70 via-dark/30 to-transparent"
        />
        <div className="absolute inset-0 flex flex-col items-start justify-end gap-4 bg-linear-to-t from-dark/80 max-sm:via-dark/60 to-dark/10 px-6 py-8 sm:px-10 lg:pb-24">
          <div className="motion-safe:animate-fade-up motion-safe:[animation-delay:150ms]">
            <h1 className="max-w-3xl text-balance font-heading text-[clamp(1.75rem,5vw,4.5rem)] text-on-dark">
              {dict.heroTitle}
            </h1>
            <div
              aria-hidden="true"
              className="mt-4 h-1 w-16 rounded-full bg-accent"
            />
          </div>
          <div className="flex flex-wrap gap-3 motion-safe:animate-fade-up motion-safe:[animation-delay:300ms]">
            <a
              href={site.bookingUrl[locale]}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm bg-accent px-5 py-3 font-semibold text-surface-alt hover:bg-accent/90 transition motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-alt focus-visible:ring-offset-2 focus-visible:ring-offset-dark"
            >
              {dict.bookTable}
              <span className="sr-only"> {dict.opensInNewTab}</span>
            </a>
            <Link
              href={`/${locale}/menu`}
              className="rounded-sm border border-on-dark px-5 py-3 font-semibold text-on-dark hover:bg-on-dark/10 transition motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-alt focus-visible:ring-offset-2 focus-visible:ring-offset-dark"
            >
              {dict.heroCta}
            </Link>
          </div>
        </div>
        <p className="absolute bottom-2 right-6 text-xs text-on-dark sm:right-10 lg:bottom-6">
          {dict.heroImageCaption}
        </p>
        {/* The wrapper centers the cue; the link animates. Both can't use the
            CSS `translate` property, which the fade-up keyframes also set. */}
        <div className="pointer-events-none absolute inset-x-0 bottom-6 hidden justify-center lg:flex">
          <a
            href="#about"
            aria-label={dict.scrollToAbout}
            className="pointer-events-auto flex size-11 items-center justify-center rounded-full text-on-dark hover:bg-on-dark/10 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-alt focus-visible:ring-offset-2 focus-visible:ring-offset-dark motion-safe:animate-fade-up motion-safe:[animation-delay:450ms]"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-6"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </a>
        </div>
      </section>
      <div className="mx-auto flex max-w-6xl justify-end px-4 py-4 sm:px-6">
        <Reveal stagger>
          <SocialLinks
            opensInNewTabLabel={dict.opensInNewTab}
            className="[&_a]:bg-accent"
          />
        </Reveal>
      </div>
      <Reveal>
        <OurStoryTeaser
          locale={locale}
          dictionary={{
            about: dict.about,
            ourStory: dict.ourStory,
            ourStoryEyebrow: dict.ourStoryEyebrow,
            photoAlt: dict.photoAlt,
          }}
        />
      </Reveal>
      <Reveal>
        <MenuPreview locale={locale} dictionary={dict} />
      </Reveal>
      <Reveal>
        <BeerBand locale={locale} dictionary={dict} />
      </Reveal>
      <Reveal>
        <Reviews
          labels={{
            title: dict.reviewsTitle,
            previousReview: dict.previousReview,
            nextReview: dict.nextReview,
            slideLabel: dict.slideLabel,
            reviewOnGoogle: dict.reviewOnGoogle,
            opensInNewTab: dict.opensInNewTab,
          }}
        />
      </Reveal>
      <Reveal>
        <Events
          locale={locale}
          title={dict.events}
          upcomingEvents={dict.upcomingEvents}
          pastEvents={dict.pastEvents}
          finished={dict.finished}
        />
      </Reveal>
      <Reveal>
        <VisitUs locale={locale} dictionary={dict} />
      </Reveal>
    </main>
  );
}
