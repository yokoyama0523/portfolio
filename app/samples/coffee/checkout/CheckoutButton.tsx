import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { Button } from "../components/ui/button";
import { cn } from "../lib/utils";

const checkoutButton = cva(
  "h-auto rounded-pill px-6.5 py-3.25 text-12 font-normal tracking-18 shadow-none",
  {
    variants: {
      tone: {
        primary: "bg-fg text-white hover:bg-fg disabled:opacity-30",
        ghost: "border-fg bg-transparent text-fg hover:bg-white hover:text-fg",
      },
    },
    defaultVariants: { tone: "primary" },
  },
);

type Props = Omit<ComponentProps<typeof Button>, "variant" | "size"> &
  VariantProps<typeof checkoutButton>;

export function CheckoutButton({ tone, className, ...props }: Props) {
  return (
    <Button
      variant={tone === "ghost" ? "outline" : "default"}
      className={cn(checkoutButton({ tone }), className)}
      {...props}
    />
  );
}
