import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "../lib/utils";
import { Button } from "./ui/button";

const pillButton = cva(
  "h-auto rounded-pill border border-ink py-0 font-got font-medium tracking-10 whitespace-nowrap shadow-none transition-bg-color disabled:cursor-default disabled:opacity-40",
  {
    variants: {
      size: {
        md: "min-h-12 px-7.5 text-14 leading-snug",
        lg: "min-h-15 px-12 text-15 leading-snug",
        sm: "min-h-10 px-5 text-13 leading-snug font-normal tracking-normal",
      },
      tone: {
        solid: "bg-ink text-white hover:bg-ink-hover",
        line: "bg-transparent text-ink hover:bg-mist",
      },
    },
    defaultVariants: { size: "md", tone: "solid" },
  },
);

type Props = Omit<ComponentProps<typeof Button>, "variant" | "size"> &
  VariantProps<typeof pillButton>;

export function PillButton({ size, tone, className, ...props }: Props) {
  return <Button className={cn(pillButton({ size, tone }), className)} {...props} />;
}
