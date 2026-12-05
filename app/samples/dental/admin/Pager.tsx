import { cx } from "~/samples/shared/cx";
import { pageList } from "../components/pageList";
import { adminPage } from "../content/admin";

const text = adminPage.list;
const button =
  "min-h-9.5 min-w-9.5 cursor-pointer rounded-pill border px-3 text-13 tabular-nums hover:not-disabled:border-sky disabled:cursor-default disabled:opacity-40";
const idle = "border-line bg-paper text-ink";

export function Pager({
  current,
  last,
  onPage,
}: {
  current: number;
  last: number;
  onPage: (page: number) => void;
}) {
  if (last <= 1) return null;
  return (
    <nav
      className="mt-4 flex flex-wrap items-center justify-center gap-1.5"
      aria-label={text.pager.label}
    >
      <button
        type="button"
        className={cx(button, idle)}
        disabled={current === 1}
        onClick={() => onPage(current - 1)}
      >
        {text.pager.prev}
      </button>
      {pageList(current, last).map((n, i) =>
        n === "gap" ? (
          <span key={`gap-${i < 2 ? "a" : "b"}`} className="px-0.5 text-ink-2" aria-hidden="true">
            …
          </span>
        ) : (
          <button
            key={n}
            type="button"
            className={cx(button, n === current ? "border-ink bg-ink text-white" : idle)}
            aria-label={text.pager.page(n)}
            aria-current={n === current ? "page" : undefined}
            onClick={() => onPage(n)}
          >
            {n}
          </button>
        ),
      )}
      <button
        type="button"
        className={cx(button, idle)}
        disabled={current === last}
        onClick={() => onPage(current + 1)}
      >
        {text.pager.next}
      </button>
    </nav>
  );
}
