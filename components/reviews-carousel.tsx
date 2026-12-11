"use client";

import { useId, useState } from "react";
import type { KeyboardEvent } from "react";
import { formatSlideLabel } from "@/lib/format-slide-label";
import type { Review } from "@/types/review";

type ReviewsCarouselProps = {
  reviews: Review[];
  labels: {
    title: string;
    previousReview: string;
    nextReview: string;
    slideLabel: string;
  };
};

const reviewSourceLabels: Record<Review["source"], string> = {
  google: "Google",
  tripadvisor: "TripAdvisor",
};

export default function ReviewsCarousel({
  reviews,
  labels,
}: ReviewsCarouselProps) {
  const headingId = useId();
  const slidesId = useId();
  const [currentIndex, setCurrentIndex] = useState(0);

  // "+ length" keeps the result positive when stepping back from the first
  // slide, because JS "%" keeps the sign of the left side: -1 % 5 is -1.
  function goTo(step: number) {
    setCurrentIndex(
      (index) => (index + step + reviews.length) % reviews.length,
    );
  }

  // On the buttons, not the wrapper: arrows then work exactly when focus is on
  // a control, and jsx-a11y rejects key handlers on non-interactive elements.
  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowRight") {
      goTo(1);
    } else if (event.key === "ArrowLeft") {
      goTo(-1);
    }
  }

  const buttonClassName =
    "rounded-sm bg-olive px-5 py-3 font-semibold text-sand hover:bg-olive/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive focus-visible:ring-offset-2";

  return (
    <section
      aria-roledescription="carousel"
      aria-labelledby={headingId}
      className="bg-sand py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <h2
          id={headingId}
          className="mb-8 text-center font-heading text-3xl sm:text-4xl"
        >
          {labels.title}
        </h2>
        <div id={slidesId} aria-live="polite" className="grid">
          {reviews.map((review, index) => (
            <div
              key={review.id}
              role="group"
              aria-roledescription="slide"
              aria-label={formatSlideLabel(
                labels.slideLabel,
                index + 1,
                reviews.length,
              )}
              aria-hidden={index === currentIndex ? undefined : true}
              className={`col-start-1 row-start-1 rounded-sm border border-wood/20 bg-white p-6 ${
                index === currentIndex ? "" : "invisible"
              }`}
            >
              <blockquote lang={review.language}>
                <p>{review.quote}</p>
                <footer className="mt-4">
                  {review.author} — {reviewSourceLabels[review.source]}
                  {review.rating !== undefined && ` (${review.rating}/5)`}
                </footer>
              </blockquote>
            </div>
          ))}
        </div>
        <div className="mt-6 flex justify-center gap-4">
          <button
            type="button"
            aria-controls={slidesId}
            onClick={() => goTo(-1)}
            onKeyDown={handleKeyDown}
            className={buttonClassName}
          >
            {labels.previousReview}
          </button>
          <button
            type="button"
            aria-controls={slidesId}
            onClick={() => goTo(1)}
            onKeyDown={handleKeyDown}
            className={buttonClassName}
          >
            {labels.nextReview}
          </button>
        </div>
      </div>
    </section>
  );
}
