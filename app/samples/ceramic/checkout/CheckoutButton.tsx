import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { Button } from "../components/ui/button";
import { cn } from "../lib/utils";

const checkoutButton = cva(
  "h-auto rounded-none px-7 py-3.25 text-11.5 font-light tracking-24 shadow-none",
  {
    variants: {
      tone: {
        primary: "bg-sumi text-ash hover:bg-sumi disabled:opacity-30",
        ghost: "border-sumi bg-transparent text-sumi hover:bg-ash hover:text-sumi",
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
