import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { Button } from "../components/ui/button";
import { cn } from "../lib/utils";

const reserveButton = cva(
  "h-auto rounded-none px-6.5 py-3.25 text-11.5 font-light tracking-22 shadow-none",
  {
    variants: {
      tone: {
        primary: "bg-ink text-paper hover:bg-sage-note disabled:opacity-30",
        ghost: "border-ink bg-transparent text-ink hover:bg-empty hover:text-ink",
      },
    },
    defaultVariants: { tone: "primary" },
  },
);

type Props = Omit<ComponentProps<typeof Button>, "variant" | "size"> &
  VariantProps<typeof reserveButton>;

export function ReserveButton({ tone, className, ...props }: Props) {
  return (
    <Button
      variant={tone === "ghost" ? "outline" : "default"}
      className={cn(reserveButton({ tone }), className)}
      {...props}
    />
  );
}
