import { Link } from "react-router";
import { crumbs } from "../content/chrome";

type Crumb = { label: string; to?: string };

export function Crumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label={crumbs.label}>
      <ol className="flex flex-wrap gap-x-2.5 gap-y-0 text-12 leading-note text-ink-2">
        {items.map((item) => (
          <li
            key={item.label}
            className="not-first:before:mr-2.5 not-first:before:content-slash"
            aria-current={item.to ? undefined : "page"}
          >
            {item.to ? (
              <Link className="underline underline-offset-4" to={item.to}>
                {item.label}
              </Link>
            ) : (
              item.label
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
