import type { ReactNode } from "react";
import { cn } from "../lib/utils";

export function Latin({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <small className={cn("block font-got text-11 tracking-24 text-sumi-2", className)}>
      {children}
    </small>
  );
}
