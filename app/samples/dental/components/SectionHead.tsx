import type { ComponentProps } from "react";
import { cn } from "../lib/utils";

export function SectionHead({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mb-12 max-w-lead max-md:mb-9", className)} {...props} />;
}
