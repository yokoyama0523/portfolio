import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

type Props = { sticky?: boolean; children: ReactNode };

export function SectionTitle({ sticky = false, children }: Props) {
  return (
    <h2
      className={cn(
        "max-w-h2 text-h2 leading-snug font-bold tracking-n1",
        sticky && "sticky top-22.5 max-lg:static",
      )}
    >
      {children}
    </h2>
  );
}
