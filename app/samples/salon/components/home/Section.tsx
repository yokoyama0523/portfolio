import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

type Props = { id?: string; label?: string; tinted?: boolean; children: ReactNode };

export function Section({ id, label, tinted = false, children }: Props) {
  return (
    <section id={id} aria-label={label} className={cn("px-gut py-sec", tinted && "bg-sage")}>
      {children}
    </section>
  );
}
