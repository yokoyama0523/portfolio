import type { ComponentProps } from "react";
import { Link } from "react-router";
import { cn } from "../../lib/utils";

export function RowLink({ className, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn(
        "font-medium whitespace-nowrap underline-offset-4 after:absolute after:inset-0 hover:underline focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:ring-inset",
        className,
      )}
      {...props}
    />
  );
}
