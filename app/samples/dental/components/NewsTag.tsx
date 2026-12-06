import type { NewsCategory } from "../content/posts";
import { cn } from "../lib/utils";
import { Badge } from "./ui/badge";

export function NewsTag({ category, className }: { category: NewsCategory; className?: string }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "w-tag rounded-pill px-0 py-0 text-12 leading-body font-normal tracking-6",
        category === "休診" ? "border-sun text-sun" : "border-line text-ink-2",
        className,
      )}
    >
      {category}
    </Badge>
  );
}
