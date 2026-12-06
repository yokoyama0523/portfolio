import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";
import { Input } from "../ui/input";

export function ShopInput({ className, ...props }: ComponentProps<typeof Input>) {
  return (
    <Input
      className={cn(
        "h-auto rounded-none border-line bg-w px-3 py-2.75 text-14 shadow-none placeholder:text-placeholder focus-visible:border-ink focus-visible:ring-0 aria-invalid:border-sale aria-invalid:ring-0 md:text-14",
        className,
      )}
      {...props}
    />
  );
}
