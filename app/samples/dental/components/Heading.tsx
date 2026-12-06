import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "../lib/utils";

const heading = cva("font-min font-semibold tracking-14 text-balance palt", {
  variants: {
    size: {
      h1: "text-h1 leading-normal",
      h2: "text-h2 leading-relaxed",
      h3: "text-18 leading-relaxed",
      free: "",
    },
  },
  defaultVariants: { size: "h2" },
});

type Props = ComponentProps<"h2"> &
  VariantProps<typeof heading> & { as?: "h1" | "h2" | "h3" | "h4" | "p" };

export function Heading({ as: Tag = "h2", size, className, ...props }: Props) {
  return <Tag className={cn(heading({ size }), className)} {...props} />;
}
