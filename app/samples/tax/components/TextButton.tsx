import type { ComponentProps } from "react";
import { cn } from "../lib/utils";
import { Button } from "./ui/button";

type Props = Omit<ComponentProps<typeof Button>, "variant" | "size">;

export function TextButton({ className, ...props }: Props) {
  return (
    <Button
      variant="ghost"
      className={cn(
        "h-auto gap-0 rounded-none px-1.5 py-px font-normal text-mute shadow-none hover:bg-transparent hover:text-ink",
        className,
      )}
      {...props}
    />
  );
}
