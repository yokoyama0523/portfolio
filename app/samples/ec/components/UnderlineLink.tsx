import type { ComponentProps } from "react";
import { Link } from "react-router";
import { cn } from "../lib/utils";

export function UnderlineLink({ className, ...props }: ComponentProps<typeof Link>) {
  return <Link className={cn("border-b border-ink", className)} {...props} />;
}
