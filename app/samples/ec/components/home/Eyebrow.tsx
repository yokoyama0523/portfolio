import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";

export function Eyebrow({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("font-en text-10 tracking-30 uppercase", className)} {...props} />;
}
