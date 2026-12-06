import type { ComponentProps } from "react";
import { cn } from "../lib/utils";

export function Section({ className, ...props }: ComponentProps<"section">) {
  return (
    <section
      className={cn("mx-auto max-w-content px-gutter pt-37.5 max-md:pt-26", className)}
      {...props}
    />
  );
}
