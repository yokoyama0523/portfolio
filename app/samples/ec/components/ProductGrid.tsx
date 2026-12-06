import type { ComponentProps } from "react";
import { cn } from "../lib/utils";

export function ProductGrid({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "grid grid-cols-four gap-x-5 gap-y-12 stagger-4 reveal-children max-md:grid-cols-two max-md:gap-x-3 max-md:gap-y-8",
        className,
      )}
      {...props}
    />
  );
}
