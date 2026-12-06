import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

type Props = { className?: string; children: ReactNode };

export function SectionTitle({ className, children }: Props) {
  return (
    <h2 className={cn("font-min text-h2 leading-normal font-normal tracking-20", className)}>
      {children}
    </h2>
  );
}
