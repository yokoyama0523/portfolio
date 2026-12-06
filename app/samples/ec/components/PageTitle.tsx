import type { ComponentProps } from "react";
import { cn } from "../lib/utils";

export function PageTitle({ className, ...props }: ComponentProps<"h1">) {
  return (
    <h1
      className={cn("mt-6 mb-2 font-en text-ttl font-normal tracking-20 uppercase", className)}
      {...props}
    />
  );
}
