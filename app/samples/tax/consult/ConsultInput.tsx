import type { ComponentProps } from "react";
import { Input } from "../components/ui/input";
import { cn } from "../lib/utils";

export function ConsultInput({ className, ...props }: ComponentProps<typeof Input>) {
  return (
    <Input
      className={cn(
        "h-auto rounded-none bg-white px-3 py-2.75 text-14 tracking-normal text-ink shadow-none placeholder:text-placeholder",
        className,
      )}
      {...props}
    />
  );
}
