import Image from "next/image";
import { brothers, familyStory } from "@/data/about";
import type { Locale } from "@/lib/dictionaries";

type AboutProps = {
  locale: Locale;
  dictionary: {
    about: string;
  };
};

export default function About({ locale, dictionary }: AboutProps) {
  return (
    <section id="about" className="bg-sand py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-10 text-center font-heading text-3xl sm:text-4xl">
          {dictionary.about}
        </h2>

        <ul className="grid gap-8 md:grid-cols-2">
          {brothers.map((brother) => (
            <li
              key={brother.id}
              className="overflow-hidden rounded-sm border border-wood/20 bg-white"
            >
              <Image
                src={brother.photo}
                alt={brother.photoAlt[locale]}
                width={400}
                height={500}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="aspect-[4/5] w-full object-cover object-top"
              />
              <div className="p-6">
                <h3 className="font-heading text-2xl">{brother.name}</h3>
                <div className="mt-3 space-y-4">
                  {brother.story[locale].map((paragraph, index) => (
                    <p key={`${brother.id}-story-${index}`}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="mx-auto mt-10 max-w-3xl space-y-4 text-center text-lg leading-relaxed">
          {familyStory[locale].map((paragraph, index) => (
            <p key={`family-story-${index}`}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
