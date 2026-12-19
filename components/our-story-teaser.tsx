import Image from "next/image";
import Link from "next/link";
import { ourStoryTeaser } from "@/data/about";
import type { Locale } from "@/lib/dictionaries";
import brothersCheers from "@/src/assets/images/staff-tasting-beer.jpg";

type OurStoryTeaserProps = {
  locale: Locale;
  dictionary: {
    about: string;
    ourStory: string;
    ourStoryEyebrow: string;
    photoAlt: { brothersCheers: string };
  };
};

export default function OurStoryTeaser({
  locale,
  dictionary,
}: OurStoryTeaserProps) {
  return (
    <section id="about" className="bg-surface py-16 md:py-24">
      <div className="mx-auto grid max-w-5xl gap-8 px-6 md:grid-cols-2 md:gap-12 md:items-center">
        <Image
          src={brothersCheers}
          alt={dictionary.photoAlt.brothersCheers}
          placeholder="blur"
          // Half the row minus half the gap; 464px once the container is full.
          sizes="(min-width: 1024px) 464px, (min-width: 768px) calc(50vw - 3rem), calc(100vw - 3rem)"
          className="aspect-[3/4] w-full rounded-sm object-cover"
        />
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
            {dictionary.ourStoryEyebrow}
          </p>
          <h2 className="mb-4 font-heading text-4xl sm:text-5xl">
            {dictionary.ourStory}
          </h2>
          <p className="mb-8 text-lg leading-relaxed text-ink-muted">
            {ourStoryTeaser[locale]}
          </p>
          <Link
            href={`/${locale}/about`}
            className="inline-flex rounded-sm bg-accent px-5 py-3 font-semibold text-on-dark hover:bg-accent/90 transition motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
          >
            {dictionary.about}
          </Link>
        </div>
      </div>
    </section>
  );
}
