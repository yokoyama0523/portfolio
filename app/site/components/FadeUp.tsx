import type { HTMLAttributes } from "react";
import { delayStep } from "../lib/motion";
import { cn } from "../lib/utils";

type Props = HTMLAttributes<HTMLElement> & {
  as?: "div" | "span" | "li";
  delay?: number;
  active?: boolean;
};

export function FadeUp({ as: Tag = "div", delay, active = true, className, ...props }: Props) {
  return (
    <Tag
      className={cn(
        active && "animate-fade-up motion-reduce:animate-none",
        active && delay !== undefined && `animate-delay-${delayStep(delay)}`,
        className,
      )}
      {...props}
    />
  );
}
