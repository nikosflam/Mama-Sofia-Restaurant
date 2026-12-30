import Image from "next/image";
import Link from "next/link";
import SocialLinks from "@/components/social-links";
import type { Locale } from "@/lib/dictionaries";
import craftBeers from "@/src/assets/images/craft-beers-closeup.jpg";

type BeerBandProps = {
  locale: Locale;
  dictionary: {
    beerBandTitle: string;
    beerBandText: string;
    beerBandCta: string;
    opensInNewTab: string;
    photoAlt: { beerBand: string };
  };
};

export default function BeerBand({ locale, dictionary }: BeerBandProps) {
  return (
    <section className="bg-dark py-12 text-on-dark">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto grid max-w-4xl gap-8 sm:grid-cols-[2fr_3fr] sm:items-center">
          <Image
            src={craftBeers}
            alt={dictionary.photoAlt.beerBand}
            placeholder="blur"
            // Two fifths of the row minus the gap (346px at full width); capped at 320px when stacked.
            sizes="(min-width: 944px) 346px, (min-width: 640px) calc(40vw - 2rem), (min-width: 352px) 320px, calc(100vw - 2rem)"
            className="mx-auto aspect-[4/5] w-full max-w-xs rounded-sm object-cover sm:max-w-none"
          />
          <div>
            <h2 className="mb-4 font-heading text-3xl sm:text-4xl">
              {dictionary.beerBandTitle}
            </h2>
            <p className="mb-8">{dictionary.beerBandText}</p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href={`/${locale}/menu#beers`}
                className="inline-flex rounded-sm bg-accent px-5 py-3 font-semibold text-surface-alt hover:bg-accent/90 transition motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-alt focus-visible:ring-offset-2 focus-visible:ring-offset-dark"
              >
                {dictionary.beerBandCta}
              </Link>
              <SocialLinks
                only="untappd"
                opensInNewTabLabel={dictionary.opensInNewTab}
                className="[&_a]:bg-accent"
                linkFocusClassName="focus-visible:ring-on-dark focus-visible:ring-offset-dark"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
