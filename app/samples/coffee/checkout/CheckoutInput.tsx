import type { ComponentProps } from "react";
import { Input } from "../components/ui/input";
import { cn } from "../lib/utils";

export function CheckoutInput({ className, ...props }: ComponentProps<typeof Input>) {
  return (
    <Input
      className={cn(
        "h-auto rounded-input border-line bg-white px-3 py-2.5 text-13.5 tracking-normal text-fg shadow-none placeholder:text-placeholder focus-visible:border-fg aria-invalid:border-fg md:text-13.5",
        className,
      )}
      {...props}
    />
  );
}
