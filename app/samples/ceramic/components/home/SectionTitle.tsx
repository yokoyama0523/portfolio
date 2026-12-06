import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

export function SectionTitle({ className, children }: { className?: string; children: ReactNode }) {
  return <h2 className={cn("font-min text-h2 font-normal", className)}>{children}</h2>;
}
