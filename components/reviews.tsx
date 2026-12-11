import reviewsData from "@/data/reviews.json";
import type { Review } from "@/types/review";
import ReviewsCarousel from "./reviews-carousel";

type ReviewsProps = {
  labels: {
    title: string;
    previousReview: string;
    nextReview: string;
    slideLabel: string;
  };
};

const reviews = reviewsData as Review[];

// A Server Component: it imports the JSON here, so the data isn't bundled into
// client JS. Only the reviews and the labels reach the Client Component as props.
export default function Reviews({ labels }: ReviewsProps) {
  if (reviews.length === 0) {
    return null;
  }

  return <ReviewsCarousel reviews={reviews} labels={labels} />;
}
