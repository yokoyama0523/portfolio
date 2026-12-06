import { Link } from "react-router";
import { cn } from "../../lib/utils";
import { Button } from "../ui/button";
import { Pagination, PaginationContent, PaginationItem } from "../ui/pagination";

type Props = { label: string; page: number; pages: number; hrefOf: (page: number) => string };

export function ListPagination({ label, page, pages, hrefOf }: Props) {
  if (pages <= 1) return null;
  return (
    <Pagination className="mt-10" aria-label={label}>
      <PaginationContent className="gap-1.5">
        {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
          <PaginationItem key={n}>
            <Button
              asChild
              variant="ghost"
              className={cn(
                "size-9 rounded-none border p-0 text-12.5 font-normal shadow-none md:text-12.5",
                n === page
                  ? "border-ink bg-ink text-w hover:bg-ink hover:text-w"
                  : "border-line hover:border-ink hover:bg-transparent",
              )}
            >
              <Link to={hrefOf(n)} aria-current={n === page ? "page" : undefined}>
                {n}
              </Link>
            </Button>
          </PaginationItem>
        ))}
      </PaginationContent>
    </Pagination>
  );
}
