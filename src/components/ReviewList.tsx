import type { Review } from "@/lib/reviews";

export function ReviewList({ reviews, className = "" }: { reviews: Review[]; className?: string }) {
  return (
    <ul className={`reviews ${className}`.trim()}>
      {reviews.map((review) => (
        <li key={review.name}>
          <figure className="review">
            <p className="stars" role="img" aria-label="5 out of 5 stars">★★★★★</p>
            <blockquote><p>{review.text}</p></blockquote>
            <figcaption>{review.name}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
