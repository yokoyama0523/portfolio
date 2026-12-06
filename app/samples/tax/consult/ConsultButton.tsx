import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { Button } from "../components/ui/button";
import { cn } from "../lib/utils";

const consultButton = cva("h-auto rounded-none px-6.5 py-3.25 text-13.5 tracking-4 shadow-none", {
  variants: {
    tone: {
      primary: "bg-blue font-bold text-white disabled:opacity-35",
      ghost: "border-ink bg-transparent font-normal text-ink hover:bg-gray hover:text-ink",
    },
  },
  defaultVariants: { tone: "primary" },
});

type Props = Omit<ComponentProps<typeof Button>, "variant" | "size"> &
  VariantProps<typeof consultButton>;

export function ConsultButton({ tone, className, ...props }: Props) {
  return (
    <Button
      variant={tone === "ghost" ? "outline" : "default"}
      className={cn(consultButton({ tone }), className)}
      {...props}
    />
  );
}
