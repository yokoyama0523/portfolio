import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

type Props = { id?: string; gray?: boolean; split?: boolean; children: ReactNode };

export function Section({ id, gray = false, split = false, children }: Props) {
  return (
    <section
      id={id}
      className={cn(
        "px-gut py-sec",
        gray && "bg-gray",
        split && "grid grid-cols-g2 items-start gap-g2 max-lg:grid-cols-one max-lg:gap-5",
      )}
    >
      {children}
    </section>
  );
}
