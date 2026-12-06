import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";

export function Caption({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "absolute bottom-cap left-gut grid w-full max-w-caption justify-items-start gap-4.5 text-left max-md:inset-x-0 max-md:bottom-cap-md max-md:max-w-none max-md:justify-items-center max-md:px-gut max-md:text-center",
        className,
      )}
      {...props}
    />
  );
}
