import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";
import { Button } from "../ui/button";

export function PillButton({ className, ...props }: ComponentProps<typeof Button>) {
  return (
    <Button
      className={cn(
        "h-auto rounded-pill bg-fg px-6.5 py-3.25 text-12.5 font-bold tracking-4 text-white hover:bg-fg",
        className,
      )}
      {...props}
    />
  );
}
