import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "../lib/utils";
import { Button } from "./ui/button";

const shopButton = cva(
  "h-auto gap-2.5 rounded-none border text-center text-12.5 font-normal tracking-14 whitespace-normal shadow-none transition-button duration-400 ease-out-lux disabled:cursor-not-allowed disabled:opacity-35 md:text-12.5",
  {
    variants: {
      tone: {
        ink: "border-ink bg-ink text-w hover:bg-w hover:text-ink disabled:hover:bg-ink disabled:hover:text-w",
        w: "border-ink bg-w text-ink hover:bg-ink hover:text-w disabled:hover:bg-w disabled:hover:text-ink",
        g: "border-line bg-transparent text-ink hover:bg-transparent hover:text-ink",
      },
      size: {
        md: "min-h-13 px-8 py-2",
        sm: "min-h-9.5 px-4 py-1.5",
      },
      block: {
        true: "flex w-full",
        false: "inline-flex",
      },
    },
    defaultVariants: { tone: "ink", size: "md", block: false },
  },
);

type Props = Omit<ComponentProps<typeof Button>, "variant" | "size"> &
  VariantProps<typeof shopButton>;

export function ShopButton({ tone, size, block, className, ...props }: Props) {
  return <Button className={cn(shopButton({ tone, size, block }), className)} {...props} />;
}
