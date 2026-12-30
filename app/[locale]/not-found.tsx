import Link from "next/link";
import { locale } from "next/root-params";
import { getDictionary, hasLocale } from "@/lib/dictionaries";

export default async function NotFound() {
  const currentLocale = await locale();
  // Not notFound(): the layout already 404s an unknown locale, and throwing
  // again from here would loop.
  if (!hasLocale(currentLocale)) {
    return null;
  }

  const dict = await getDictionary(currentLocale);

  return (
    <main>
      <section className="bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h1 className="text-balance font-heading text-3xl sm:text-4xl">
            {dict.notFoundTitle}
          </h1>
          <div
            aria-hidden="true"
            className="mx-auto mt-4 h-1 w-16 rounded-full bg-accent"
          />
          <p className="mb-10 mt-6 text-lg">{dict.notFoundText}</p>
          <Link
            href={`/${currentLocale}`}
            className="inline-flex rounded-sm bg-accent px-5 py-3 font-semibold text-surface-alt hover:bg-accent/90 transition motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            {dict.notFoundCta}
          </Link>
        </div>
      </section>
    </main>
  );
}
