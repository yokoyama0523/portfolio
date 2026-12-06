import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { Button } from "../components/ui/button";
import { cn } from "../lib/utils";

const quoteButton = cva(
  "h-auto rounded-none px-6.5 py-3.25 text-13 font-normal tracking-12 shadow-none",
  {
    variants: {
      tone: {
        primary: "bg-ink text-white hover:bg-ink disabled:opacity-35",
        ghost: "border-ink bg-transparent text-ink hover:bg-white hover:text-ink",
      },
    },
    defaultVariants: { tone: "primary" },
  },
);

type Props = Omit<ComponentProps<typeof Button>, "variant" | "size"> &
  VariantProps<typeof quoteButton>;

export function QuoteButton({ tone, className, ...props }: Props) {
  return (
    <Button
      variant={tone === "ghost" ? "outline" : "default"}
      className={cn(quoteButton({ tone }), className)}
      {...props}
    />
  );
}
