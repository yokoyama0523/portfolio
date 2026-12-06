import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";
import { Img } from "../Img";

export function ZoomImg({ className, ...props }: ComponentProps<typeof Img>) {
  return (
    <Img
      className={cn(
        "size-full object-cover transition-zoom duration-1600 ease-out-lux group-hover:scale-103 motion-reduce:transition-none",
        className,
      )}
      {...props}
    />
  );
}
