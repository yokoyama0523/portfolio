import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";

export function GuideHeading({ className, ...props }: ComponentProps<"h2">) {
  return (
    <h2
      className={cn("mb-4 pt-12 font-en text-12 font-normal tracking-20 uppercase", className)}
      {...props}
    />
  );
}
