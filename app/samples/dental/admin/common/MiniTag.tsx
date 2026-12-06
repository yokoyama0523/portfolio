import type { ReactNode } from "react";
import { Badge } from "../../components/ui/badge";
import { cn } from "../../lib/utils";

export function MiniTag({ alert = false, children }: { alert?: boolean; children: ReactNode }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "rounded-xs bg-paper px-1.25 py-0 text-10 leading-relaxed font-normal",
        alert ? "border-sun text-sun" : "border-line text-ink-2",
      )}
    >
      {children}
    </Badge>
  );
}
