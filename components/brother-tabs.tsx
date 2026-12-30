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
            {brother.name[locale]}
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
            className={`col-start-1 row-start-1 grid content-start items-center gap-8 transition-opacity duration-300 motion-reduce:transition-none lg:grid-cols-2 lg:content-stretch lg:gap-12 ${
              selectedId === brother.id ? "" : "opacity-0"
            }`}
          >
            <Image
              src={brother.photo}
              alt={brother.photoAlt[locale]}
              width={1000}
              height={1333}
              sizes="(min-width: 1024px) 464px, (min-width: 480px) 448px, calc(100vw - 2rem)"
              className="mx-auto h-auto w-full max-w-md rounded-sm lg:max-w-none"
            />
            <div>
              <h3 className="font-heading text-2xl">{brother.name[locale]}</h3>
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
