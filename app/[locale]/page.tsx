import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/lib/dictionaries";
import VisitUs from "@/components/visit-us";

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
          src="/AnessisHeroFront.jpg"
          alt={dict.heroImageAlt}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 flex flex-col items-start justify-end gap-4 bg-linear-to-t from-charcoal/80 to-charcoal/10 px-6 py-8 sm:px-10">
          <h1 className="font-heading text-[clamp(1.75rem,5vw,3.5rem)] text-sand">
            {dict.heroTitle}
          </h1>
          <Link
            href={`/${locale}/menu`}
            className="rounded-sm bg-terracotta px-5 py-3 font-semibold text-white hover:bg-terracotta/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal"
          >
            {dict.heroCta}
          </Link>
        </div>
      </section>
      <section className="text-center">
        <h2>{dict.menuPreview}</h2>
        <p>Placeholder text.</p>
      </section>
      <section className="text-center">
        <h2>{dict.about}</h2>
        <p>Placeholder text.</p>
      </section>
      <section className="text-center">
        <h2>{dict.reviews}</h2>
        <p>Placeholder text.</p>
      </section>
      <VisitUs locale={locale} dictionary={dict} />
      <section className="text-center">
        <h2>{dict.events}</h2>
        <p>Placeholder text.</p>
      </section>
    </main>
  );
}
