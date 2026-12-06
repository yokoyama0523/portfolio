import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

type Props = { id?: string; dark?: boolean; children: ReactNode };

export function Section({ id, dark = false, children }: Props) {
  return (
    <section id={id} className={cn("px-gut py-sec", dark && "bg-forest text-paper")}>
      {children}
    </section>
  );
}
