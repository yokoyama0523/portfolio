import type { ComponentProps } from "react";
import { Input } from "../components/ui/input";
import { cn } from "../lib/utils";

export function CheckoutInput({ className, ...props }: ComponentProps<typeof Input>) {
  return (
    <Input
      className={cn(
        "h-auto rounded-none border-0 border-b border-sumi bg-transparent px-0 py-2.25 text-13 font-light tracking-normal text-sumi shadow-none placeholder:text-placeholder md:text-13",
        className,
      )}
      {...props}
    />
  );
}
