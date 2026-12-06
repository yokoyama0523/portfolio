import type { ComponentProps } from "react";
import { cn } from "../lib/utils";

export function Stamp({ className, ...props }: ComponentProps<"time">) {
  return <time className={cn("tracking-4 text-ink-2 tabular-nums", className)} {...props} />;
}
