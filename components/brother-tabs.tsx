"use client";

import Image from "next/image";
import { brothers } from "@/data/about";
import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { BrotherId } from "@/data/about";
import type { Locale } from "@/lib/dictionaries";

type BrotherTabsProps = {
  locale: Locale;
  label: string;
};

export default function BrotherTabs({ locale, label }: BrotherTabsProps) {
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
    <>
      <div
        role="tablist"
        aria-label={label}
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
            className={`rounded-sm border px-5 py-3 font-semibold transition motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
              selectedId === brother.id
                ? "border-accent bg-accent text-on-dark"
                : "border-ink-muted/20 bg-surface-alt text-ink hover:border-brand"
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
            className={`col-start-1 row-start-1 grid overflow-hidden rounded-sm border border-ink-muted/20 bg-surface-alt transition-opacity duration-300 motion-reduce:transition-none md:min-h-[36rem] md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] ${
              selectedId === brother.id ? "" : "opacity-0"
            }`}
          >
            <Image
              src={brother.photo}
              alt={brother.photoAlt[locale]}
              width={1000}
              height={1333}
              sizes="(min-width: 768px) 288px, (min-width: 640px) calc(100vw - 3rem), calc(100vw - 2rem)"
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
    </>
  );
}
