import type { ComponentProps } from "react";
import { Input } from "../components/ui/input";
import { cn } from "../lib/utils";

const densities = {
  field: "px-3 py-2.5",
  cell: "px-2 py-1.75",
};

type Props = ComponentProps<typeof Input> & { density?: keyof typeof densities };

export function QuoteInput({ density = "field", className, ...props }: Props) {
  return (
    <Input
      className={cn(
        "h-auto rounded-none border-line bg-white text-13.5 tracking-normal text-ink shadow-none placeholder:text-placeholder focus-visible:border-ink aria-invalid:border-err md:text-13.5",
        densities[density],
        className,
      )}
      {...props}
    />
  );
}
