import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { Button } from "../components/ui/button";
import { cn } from "../lib/utils";

const openhouseButton = cva(
  "h-auto rounded-none px-6.5 py-3.25 text-12 font-light tracking-20 shadow-none",
  {
    variants: {
      tone: {
        primary: "bg-sumi text-white hover:bg-forest disabled:opacity-30",
        ghost: "border-sumi bg-transparent text-sumi hover:bg-paper hover:text-sumi",
      },
    },
    defaultVariants: { tone: "primary" },
  },
);

type Props = Omit<ComponentProps<typeof Button>, "variant" | "size"> &
  VariantProps<typeof openhouseButton>;

export function OpenhouseButton({ tone, className, ...props }: Props) {
  return (
    <Button
      variant={tone === "ghost" ? "outline" : "default"}
      className={cn(openhouseButton({ tone }), className)}
      {...props}
    />
  );
}
