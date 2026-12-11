"use client";

import Image from "next/image";
import Link from "next/link";
import { aboutTeaser, brothers } from "@/data/about";
import { useState } from "react";
import type { BrotherId } from "@/data/about";
import type { Locale } from "@/lib/dictionaries";

type AboutProps = {
  locale: Locale;
  dictionary: {
    about: string;
    chooseBrother: string;
    meetTheFamily: string;
  };
};

export default function About({ locale, dictionary }: AboutProps) {
  const [selectedId, setSelectedId] = useState<BrotherId>("dimitris");
  const selectedBrother = brothers.find((brother) => brother.id === selectedId);

  if (!selectedBrother) {
    throw new Error(`No About data found for brother "${selectedId}".`);
  }

  return (
    <section id="about" className="bg-sand py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-4 text-center font-heading text-3xl sm:text-4xl">
          {dictionary.about}
        </h2>
        <p className="mx-auto mb-10 max-w-2xl text-center">
          {aboutTeaser[locale]}
        </p>

        <div
          role="group"
          aria-label={dictionary.chooseBrother}
          className="mb-6 flex justify-center gap-3"
        >
          {brothers.map((brother) => (
            <button
              key={brother.id}
              type="button"
              aria-pressed={selectedId === brother.id}
              aria-controls="selected-brother"
              onClick={() => setSelectedId(brother.id)}
              className={`rounded-sm border px-5 py-3 font-semibold transition motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive focus-visible:ring-offset-2 focus-visible:ring-offset-sand ${
                selectedId === brother.id
                  ? "border-olive bg-olive text-sand"
                  : "border-wood/20 bg-white text-charcoal hover:border-olive"
              }`}
            >
              {brother.name}
            </button>
          ))}
        </div>

        <article
          id="selected-brother"
          className="grid overflow-hidden rounded-sm border border-wood/20 bg-white md:min-h-[36rem] md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
        >
          <Image
            src={selectedBrother.photo}
            alt={selectedBrother.photoAlt[locale]}
            width={1000}
            height={1333}
            sizes="(min-width: 768px) 40vw, calc(100vw - 3rem)"
            className="aspect-[4/5] w-full object-cover object-top md:h-full md:aspect-auto"
          />
          <div className="p-6 sm:p-8">
            <h3 className="font-heading text-2xl">{selectedBrother.name}</h3>
            <div className="mt-4 space-y-4">
              {selectedBrother.story[locale].map((paragraph, index) => (
                <p key={`${selectedBrother.id}-story-${index}`}>{paragraph}</p>
              ))}
            </div>
          </div>
        </article>

        <div className="mt-8 text-center">
          <Link
            href={`/${locale}/about`}
            className="inline-flex rounded-sm bg-olive px-5 py-3 font-semibold text-sand hover:bg-olive/90 transition motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive focus-visible:ring-offset-2"
          >
            {dictionary.meetTheFamily}
          </Link>
        </div>
      </div>
    </section>
  );
}
