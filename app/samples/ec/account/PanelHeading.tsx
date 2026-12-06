import type { ComponentProps } from "react";
import { cn } from "../lib/utils";

export function PanelHeading({ className, ...props }: ComponentProps<"h2">) {
  return <h2 className={cn("mb-3.5 text-16 font-medium", className)} {...props} />;
}
