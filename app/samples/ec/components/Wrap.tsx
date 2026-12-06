import type { ComponentProps } from "react";
import { cn } from "../lib/utils";

export function Wrap({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mx-auto max-w-wrap px-gut", className)} {...props} />;
}
