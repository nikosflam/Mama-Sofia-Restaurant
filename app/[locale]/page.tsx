import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/lib/dictionaries";
import About from "@/components/about";
import Events from "@/components/events";
import MenuPreview from "@/components/menu-preview";
import Reveal from "@/components/reveal";
import Reviews from "@/components/reviews";
import SocialLinks from "@/components/social-links";
import VisitUs from "@/components/visit-us";
import { getLocalizedAlternates } from "@/lib/metadata";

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
      <section className="relative min-h-[320px] sm:min-h-[420px]">
        <Image
          src="/anessis-hero-front.jpg"
          alt={dict.heroImageAlt}
          fill
          className="object-cover"
          loading="eager"
          fetchPriority="high"
          quality={60}
          sizes="100vw"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-linear-to-b from-charcoal/70 via-charcoal/30 to-transparent"
        />
        <div className="absolute inset-0 flex flex-col items-start justify-end gap-4 bg-linear-to-t from-charcoal/80 to-charcoal/10 px-6 py-8 sm:px-10">
          <h1 className="font-heading text-[clamp(1.75rem,5vw,3.5rem)] text-sand">
            {dict.heroTitle}
          </h1>
          <Link
            href={`/${locale}/menu`}
            className="rounded-sm bg-terracotta px-5 py-3 font-semibold text-white hover:bg-terracotta/90 transition motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal"
          >
            {dict.heroCta}
          </Link>
        </div>
      </section>
      <div className="mx-auto flex max-w-6xl justify-end px-4 py-4 sm:px-6">
        <SocialLinks opensInNewTabLabel={dict.opensInNewTab} />
      </div>
      {/* About is a Client Component: its props are serialized into the page,
          so pass only the strings it uses. */}
      <Reveal>
        <About
          locale={locale}
          dictionary={{
            about: dict.about,
            chooseBrother: dict.chooseBrother,
            meetTheFamily: dict.meetTheFamily,
          }}
        />
      </Reveal>
      <Reveal>
        <MenuPreview locale={locale} dictionary={dict} />
      </Reveal>
      <Reveal>
        <Reviews
          labels={{
            title: dict.reviewsTitle,
            previousReview: dict.previousReview,
            nextReview: dict.nextReview,
            slideLabel: dict.slideLabel,
          }}
        />
      </Reveal>
      <Reveal>
        <Events
          locale={locale}
          title={dict.events}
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
