import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";

export function SectionTitle({ className, ...props }: ComponentProps<"h2">) {
  return (
    <h2
      className={cn("reveal font-en text-13 font-normal tracking-20 uppercase", className)}
      {...props}
    />
  );
}
