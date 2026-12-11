"use client";

import Image from "next/image";
import Link from "next/link";
import { aboutTeaser, brothers } from "@/data/about";
import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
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
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const currentIndex = brothers.findIndex(
      (brother) => brother.id === selectedId,
    );
    const lastIndex = brothers.length - 1;
    let nextIndex: number;

    switch (event.key) {
      case "ArrowRight":
        nextIndex = currentIndex === lastIndex ? 0 : currentIndex + 1;
        break;
      case "ArrowLeft":
        nextIndex = currentIndex === 0 ? lastIndex : currentIndex - 1;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = lastIndex;
        break;
      default:
        return;
    }

    event.preventDefault();
    const nextBrother = brothers[nextIndex];
    if (!nextBrother) return;
    setSelectedId(nextBrother.id);
    tabRefs.current[nextIndex]?.focus();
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
          role="tablist"
          aria-label={dictionary.chooseBrother}
          className="mb-6 flex justify-center gap-3"
        >
          {brothers.map((brother, index) => (
            <button
              key={brother.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              id={`tab-${brother.id}`}
              type="button"
              role="tab"
              aria-selected={selectedId === brother.id}
              tabIndex={selectedId === brother.id ? 0 : -1}
              aria-controls={`panel-${brother.id}`}
              onClick={() => setSelectedId(brother.id)}
              onKeyDown={handleTabKeyDown}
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

        <div className="grid">
          {brothers.map((brother) => (
            <article
              key={brother.id}
              id={`panel-${brother.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${brother.id}`}
              tabIndex={selectedId === brother.id ? 0 : undefined}
              inert={selectedId !== brother.id}
              className={`col-start-1 row-start-1 grid overflow-hidden rounded-sm border border-wood/20 bg-white transition-opacity duration-300 motion-reduce:transition-none md:min-h-[36rem] md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] ${
                selectedId === brother.id ? "" : "opacity-0"
              }`}
            >
              <Image
                src={brother.photo}
                alt={brother.photoAlt[locale]}
                width={1000}
                height={1333}
                sizes="(min-width: 768px) 40vw, calc(100vw - 3rem)"
                className="aspect-[4/5] w-full object-cover object-top md:h-full md:aspect-auto"
              />
              <div className="p-6 sm:p-8">
                <h3 className="font-heading text-2xl">{brother.name}</h3>
                <div className="mt-4 space-y-4">
                  {brother.story[locale].map((paragraph, index) => (
                    <p key={`${brother.id}-story-${index}`}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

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
