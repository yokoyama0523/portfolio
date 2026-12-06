import type { ComponentProps } from "react";
import { cn } from "../lib/utils";
import { Heading } from "./Heading";

export function SectionTitle({ className, ...props }: ComponentProps<"h2">) {
  return <Heading size="h2" className={cn("mb-5.5", className)} {...props} />;
}
