import type { ReactNode } from "react";
import { cn } from "../lib/utils";

export function CountBadge({ bump = false, children }: { bump?: boolean; children: ReactNode }) {
  return (
    <b
      className={cn(
        "absolute top-1.25 right-0.75 grid h-3.75 min-w-3.75 place-items-center rounded-badge bg-ink px-1 text-9.5 font-medium text-w transition-button duration-500 group-data-over/hd:bg-w group-data-over/hd:text-ink",
        bump && "motion-safe:animate-bump",
      )}
    >
      {children}
    </b>
  );
}
