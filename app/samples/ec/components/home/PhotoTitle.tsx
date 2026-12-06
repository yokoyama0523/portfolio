import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";

export function PhotoTitle({ className, ...props }: ComponentProps<"h2">) {
  return (
    <h2
      className={cn("font-en text-sec font-normal tracking-20 uppercase", className)}
      {...props}
    />
  );
}
