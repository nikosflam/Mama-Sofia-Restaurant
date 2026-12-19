import reviewsData from "@/data/reviews.json";
import { site } from "@/lib/site";
import type { Review } from "@/types/review";
import ReviewsCarousel from "./reviews-carousel";

type ReviewsProps = {
  labels: {
    title: string;
    previousReview: string;
    nextReview: string;
    slideLabel: string;
    reviewOnGoogle: string;
    opensInNewTab: string;
  };
};

const reviews = reviewsData as Review[];

// A Server Component: it imports the JSON here, so the data isn't bundled into
// client JS. Only the reviews and the labels reach the Client Component as props.
export default function Reviews({ labels }: ReviewsProps) {
  if (reviews.length === 0) {
    return null;
  }

  // The link is passed as children so it sits inside the carousel's <section>
  // but stays server HTML.
  return (
    <ReviewsCarousel reviews={reviews} labels={labels}>
      <p className="mt-8 text-center">
        <a
          href={site.googleReviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 hover:decoration-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
        >
          {labels.reviewOnGoogle}
          <span className="sr-only"> {labels.opensInNewTab}</span>
        </a>
      </p>
    </ReviewsCarousel>
  );
}
