import type { ReactNode } from "react";
import { Link } from "react-router";
import { pageList } from "../lib/pageList";
import { cn } from "../lib/utils";
import { Button } from "./ui/button";
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem } from "./ui/pagination";

type Text = { label: string; prev: string; next: string; page: (n: number) => string };

type Props = {
  text: Text;
  current: number;
  last: number;
  hrefOf: (n: number) => string;
  onMove: () => void;
};

const pill =
  "h-auto min-h-11 min-w-11 rounded-pill px-4 text-14 font-normal tabular-nums shadow-none";

function PageLink({
  to,
  active = false,
  label,
  onMove,
  children,
}: {
  to: string | null;
  active?: boolean;
  label?: string;
  onMove: () => void;
  children: ReactNode;
}) {
  if (!to)
    return (
      <Button variant="outline" disabled className={cn(pill, "border-line bg-paper")}>
        {children}
      </Button>
    );
  return (
    <Button
      asChild
      variant="outline"
      className={cn(
        pill,
        active
          ? "border-ink bg-ink text-white hover:bg-ink hover:text-white"
          : "border-line bg-paper hover:border-sky hover:bg-paper",
      )}
    >
      <Link
        to={to}
        preventScrollReset
        onClick={onMove}
        aria-label={label}
        aria-current={active ? "page" : undefined}
      >
        {children}
      </Link>
    </Button>
  );
}

export function NewsPager({ text, current, last, hrefOf, onMove }: Props) {
  if (last <= 1) return null;
  return (
    <Pagination className="mt-10" aria-label={text.label}>
      <PaginationContent className="flex-wrap justify-center gap-2">
        <PaginationItem>
          <PageLink to={current > 1 ? hrefOf(current - 1) : null} onMove={onMove}>
            {text.prev}
          </PageLink>
        </PaginationItem>
        {pageList(current, last).map((n, i) => (
          <PaginationItem key={n === "gap" ? `gap-${i}` : n}>
            {n === "gap" ? (
              <PaginationEllipsis className="text-ink-2" />
            ) : (
              <PageLink to={hrefOf(n)} active={n === current} label={text.page(n)} onMove={onMove}>
                {n}
              </PageLink>
            )}
          </PaginationItem>
        ))}
        <PaginationItem>
          <PageLink to={current < last ? hrefOf(current + 1) : null} onMove={onMove}>
            {text.next}
          </PageLink>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
