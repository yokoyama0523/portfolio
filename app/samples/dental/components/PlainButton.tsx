import type { ComponentProps } from "react";
import { cn } from "../lib/utils";
import { Button } from "./ui/button";

type Props = Omit<ComponentProps<typeof Button>, "variant" | "size">;

export function PlainButton({ className, ...props }: Props) {
  return (
    <Button
      variant="ghost"
      className={cn(
        "h-auto gap-0 rounded-none p-0 font-normal tracking-normal whitespace-normal shadow-none hover:bg-transparent hover:text-current",
        className,
      )}
      {...props}
    />
  );
}
