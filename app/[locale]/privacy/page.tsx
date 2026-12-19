import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/lib/dictionaries";
import { getLocalizedAlternates } from "@/lib/metadata";
import Reveal from "@/components/reveal";
import { site } from "@/lib/site";

const phoneLinkClasses =
  "rounded-sm underline underline-offset-4 hover:decoration-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface-alt";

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
    title: dictionary.privacyTitle,
    alternates: getLocalizedAlternates(locale, "/privacy"),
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
      <section className="bg-surface py-16 md:py-24">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <h1 className="mb-4 text-center text-3xl sm:text-4xl md:text-5xl">
            {dict.privacyTitle}
          </h1>
        </div>
      </section>
      <div className="bg-surface-alt py-16 md:py-24">
        <div className="mx-auto w-full max-w-3xl space-y-10 px-4 sm:px-6">
          {dict.privacySections.map(({ heading, body }) => (
            <Reveal key={heading}>
              <section>
                <h2 className="mb-3 font-heading text-2xl sm:text-3xl">
                  {heading}
                </h2>
                <p>{body}</p>
              </section>
            </Reveal>
          ))}
          <Reveal>
            <section>
              <h2 className="mb-3 font-heading text-2xl sm:text-3xl">
                {dict.privacyContactHeading}
              </h2>
              <address className="space-y-1 not-italic">
                <p>{site.name}</p>
                <p>{site.address[locale]}</p>
                <p>
                  {dict.phone}:{" "}
                  <a
                    href={`tel:${site.phone.e164}`}
                    className={phoneLinkClasses}
                  >
                    {site.phone.display}
                  </a>
                </p>
              </address>
            </section>
          </Reveal>
        </div>
      </div>
    </main>
  );
}
