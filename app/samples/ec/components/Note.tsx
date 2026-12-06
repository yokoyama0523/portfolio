import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "../lib/utils";

const note = cva("", {
  variants: {
    tone: {
      note: "text-12 text-mute",
      alert: "text-12 text-sale",
      small: "text-11.5 text-mute",
    },
  },
  defaultVariants: { tone: "note" },
});

type Props = ComponentProps<"p"> & VariantProps<typeof note>;

export function Note({ tone, className, ...props }: Props) {
  return <p className={cn(note({ tone }), className)} {...props} />;
}
