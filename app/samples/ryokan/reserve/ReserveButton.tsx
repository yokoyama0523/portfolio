import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { Button } from "../components/ui/button";
import { cn } from "../lib/utils";

const reserveButton = cva(
  "h-auto rounded-none px-7.5 py-3.5 text-12 font-light tracking-30 shadow-none",
  {
    variants: {
      tone: {
        primary: "bg-fg text-white hover:bg-t18 disabled:opacity-30",
        ghost: "border-fg bg-transparent text-fg hover:bg-t08 hover:text-fg",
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
