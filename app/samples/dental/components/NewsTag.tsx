import type { NewsCategory } from "../content/posts";
import { cx } from "../lib/cx";

export function NewsTag({ category, className }: { category: NewsCategory; className?: string }) {
  return (
    <span
      className={cx(
        "inline-flex w-tag items-center justify-center rounded-pill border text-12 leading-body tracking-6 whitespace-nowrap",
        category === "休診" ? "border-sun text-sun" : "border-line text-ink-2",
        className,
      )}
    >
      {category}
    </span>
  );
}
