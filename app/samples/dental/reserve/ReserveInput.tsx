import type { ComponentProps } from "react";
import { Input } from "../components/ui/input";
import { cn } from "../lib/utils";

export function ReserveInput({ className, ...props }: ComponentProps<typeof Input>) {
  return (
    <Input
      className={cn(
        "h-auto min-h-12.5 rounded-box bg-paper px-3.5 font-got text-16 leading-relaxed text-ink shadow-none placeholder:text-placeholder focus-visible:border-ink md:text-16",
        className,
      )}
      {...props}
    />
  );
}
