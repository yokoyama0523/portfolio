import type { Product } from "../../content/catalog";
import { itemPage as text } from "../../content/item";
import { note, smallTitle } from "../../ui";
import { Stars } from "../Stars";

export function Reviews({ product }: { product: Product }) {
  const { reviews } = product;
  const average = reviews.length
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
    : 0;
  return (
    <section className="mt-reviews border-t border-line pt-8">
      <div>
        <h2 className={smallTitle}>{text.reviewsTitle}</h2>
      </div>
      <div className="mb-4 flex items-baseline gap-3">
        {reviews.length ? (
          <>
            <b className="text-28 font-medium">{average.toFixed(1)}</b>
            <Stars value={Math.round(average)} />
            <span className={note}>{text.reviewCount(reviews.length)}</span>
          </>
        ) : (
          <span className={note}>{text.noReviews}</span>
        )}
      </div>
      <ul>
        {reviews.map((review) => (
          <li
            key={review.who + review.text}
            className="grid grid-cols-one gap-1 border-t border-line py-3.5"
          >
            <Stars value={review.rating} />
            <span>{review.text}</span>
            <span className="text-11.5 text-mute">{text.reviewer(review.who, review.size)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
