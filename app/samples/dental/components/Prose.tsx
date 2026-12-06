import type { ComponentProps } from "react";
import { cn } from "../lib/utils";

type Props = ComponentProps<"p"> & { as?: "p" | "div" };

export function Prose({ as: Tag = "p", className, ...props }: Props) {
  return <Tag className={cn("text-15 leading-prose", className)} {...props} />;
}
