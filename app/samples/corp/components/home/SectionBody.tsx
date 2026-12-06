import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

export function SectionBody({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-head gap-6 max-md:grid-cols-one max-md:gap-2">
      <div className={cn("col-start-2 max-md:col-start-1", className)}>{children}</div>
    </div>
  );
}
