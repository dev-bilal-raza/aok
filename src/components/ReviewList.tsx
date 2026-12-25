import type { Review } from "@/lib/reviews";

export function ReviewList({ reviews, className = "" }: { reviews: Review[]; className?: string }) {
  return (
    <ul className={`reviews ${className}`.trim()}>
      {reviews.map((review) => (
        <li key={review.name}>
          <figure className="review">
            <p className="stars" role="img" aria-label={`${review.rating} out of 5 stars`}>{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</p>
            <blockquote><p>{review.text}</p></blockquote>
            <figcaption>{review.name}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
