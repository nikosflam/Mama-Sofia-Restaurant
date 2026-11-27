import reviewsData from "@/data/reviews.json";
import type { Review } from "@/types/review";

type ReviewsProps = {
  title: string;
};

const reviews = reviewsData as Review[];
const reviewSourceLabels: Record<Review["source"], string> = {
  google: "Google",
  tripadvisor: "TripAdvisor",
};

export default function Reviews({ title }: ReviewsProps) {
  if (reviews.length === 0) {
    return null;
  }

  return (
    <section className="bg-sand py-16 md:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <h2 className="mb-8 text-center font-heading text-3xl sm:text-4xl">
          {title}
        </h2>
        <ul className="grid gap-6 md:grid-cols-3">
          {reviews.map((review) => (
            <li
              key={review.id}
              className="rounded-sm border border-wood/20 bg-white p-6"
            >
              <blockquote lang={review.language}>
                <p>{review.quote}</p>
                <footer className="mt-4">
                  {review.author} — {reviewSourceLabels[review.source]}
                  {review.rating !== undefined && ` (${review.rating}/5)`}
                </footer>
              </blockquote>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
