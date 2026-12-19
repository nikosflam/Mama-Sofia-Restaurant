"use client";

import { useId, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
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
  children?: ReactNode;
};

const reviewSourceLabels: Record<Review["source"], string> = {
  google: "Google",
  tripadvisor: "TripAdvisor",
};

// Decorative: the footer already names the source, so the icons are hidden
// from screen readers. The TripAdvisor mark is a simplified stand-in.
function SourceIcon({ source }: { source: Review["source"] }) {
  if (source === "tripadvisor") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-8 w-8">
        <circle cx="12" cy="12" r="12" fill="#00aa6c" />
        <circle cx="8" cy="12" r="3.2" fill="#fff" />
        <circle cx="16" cy="12" r="3.2" fill="#fff" />
        <circle cx="8" cy="12" r="1.3" fill="#1e1b18" />
        <circle cx="16" cy="12" r="1.3" fill="#1e1b18" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7">
      <path
        fill="#4285f4"
        d="M23.52 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.46a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.58-5.17 3.58-8.81z"
      />
      <path
        fill="#34a853"
        d="M12 24c3.24 0 5.96-1.07 7.94-2.91l-3.88-3a7.2 7.2 0 0 1-10.72-3.78H1.3v3.09A12 12 0 0 0 12 24z"
      />
      <path
        fill="#fbbc05"
        d="M5.34 14.31a7.2 7.2 0 0 1 0-4.62V6.6H1.3a12 12 0 0 0 0 10.8l4.04-3.09z"
      />
      <path
        fill="#ea4335"
        d="M12 4.75c1.76 0 3.34.61 4.59 1.8l3.44-3.44A11.5 11.5 0 0 0 12 0 12 12 0 0 0 1.3 6.6l4.04 3.09A7.2 7.2 0 0 1 12 4.75z"
      />
    </svg>
  );
}

// Five stars, `rating` of them filled. Decorative: the rating is also written
// as "5/5" for screen readers in the footer.
function Stars({ rating }: { rating: number }) {
  return (
    <div aria-hidden="true" className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          viewBox="0 0 20 20"
          className={`h-5 w-5 ${star <= rating ? "text-accent" : "text-ink-muted/25"}`}
          fill="currentColor"
        >
          <path d="M10 1.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L1.3 7.8l6.1-.7L10 1.5z" />
        </svg>
      ))}
    </div>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={direction === "left" ? "M12.5 4l-6 6 6 6" : "M7.5 4l6 6-6 6"} />
    </svg>
  );
}

export default function ReviewsCarousel({
  reviews,
  labels,
  children,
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

  const arrowClassName =
    "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-ink-muted transition hover:bg-surface-muted hover:text-brand sm:h-12 sm:w-12 motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface";

  return (
    <section
      aria-roledescription="carousel"
      aria-labelledby={headingId}
      className="bg-surface py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-5xl px-3 sm:px-6">
        <h2
          id={headingId}
          className="text-center font-heading text-3xl uppercase tracking-wider sm:text-4xl"
        >
          {labels.title}
        </h2>
        <div
          aria-hidden="true"
          className="mx-auto mb-10 mt-4 h-0.5 w-16 bg-accent"
        />

        <div className="flex items-center gap-1 sm:gap-4">
          <button
            type="button"
            aria-label={labels.previousReview}
            aria-controls={slidesId}
            onClick={() => goTo(-1)}
            onKeyDown={handleKeyDown}
            className={arrowClassName}
          >
            <Chevron direction="left" />
          </button>
          <div id={slidesId} aria-live="polite" className="grid min-w-0 flex-1">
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
                className={`col-start-1 row-start-1 flex flex-col pt-7 ${
                  index === currentIndex ? "" : "invisible"
                }`}
              >
                <blockquote
                  lang={review.language}
                  className="flex flex-1 flex-col"
                >
                  <div className="relative flex flex-1 flex-col items-center justify-center rounded-md border border-ink-muted/25 bg-surface-alt px-5 pb-8 pt-11 text-center shadow-sm sm:px-10">
                    <div className="absolute left-1/2 top-0 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ink-muted/25 bg-surface-alt shadow-sm">
                      <SourceIcon source={review.source} />
                    </div>
                    {review.rating !== undefined && (
                      <Stars rating={review.rating} />
                    )}
                    <p className="mt-5 font-heading text-lg leading-relaxed sm:text-xl">
                      {review.quote}
                    </p>
                    {/* The tail of the speech bubble: a rotated square whose
                      two outer borders continue the card's border. */}
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-b border-r border-ink-muted/25 bg-surface-alt"
                    />
                  </div>
                  <footer className="mt-7 text-center">
                    <cite className="font-heading text-xl font-semibold not-italic">
                      {review.author}
                    </cite>
                    <p className="mt-1 text-sm text-ink/80">
                      {reviewSourceLabels[review.source]}
                      {review.rating !== undefined && (
                        <span className="sr-only"> {review.rating}/5</span>
                      )}
                    </p>
                  </footer>
                </blockquote>
              </div>
            ))}
          </div>

          <button
            type="button"
            aria-label={labels.nextReview}
            aria-controls={slidesId}
            onClick={() => goTo(1)}
            onKeyDown={handleKeyDown}
            className={arrowClassName}
          >
            <Chevron direction="right" />
          </button>
        </div>

        {/* Position dots: decorative, because the slide label ("2 of 5")
            already tells screen readers where they are. */}
        <div aria-hidden="true" className="mt-8 flex justify-center gap-2">
          {reviews.map((review, index) => (
            <span
              key={review.id}
              className={`h-2.5 w-2.5 rounded-full transition-colors ${
                index === currentIndex ? "bg-accent" : "bg-ink-muted/25"
              }`}
            />
          ))}
        </div>
        {children}
      </div>
    </section>
  );
}
