import type { ComponentProps } from "react";
import { Input } from "../components/ui/input";
import { cn } from "../lib/utils";

export function ReserveInput({ className, ...props }: ComponentProps<typeof Input>) {
  return (
    <Input
      className={cn(
        "h-auto rounded-none border-0 border-b border-fg bg-transparent px-0 py-2.5 text-13.5 font-light tracking-6 text-fg shadow-none placeholder:text-placeholder md:text-13.5",
        className,
      )}
      {...props}
    />
  );
}
