import { type ReactNode, useRef } from "react";
import { useInView } from "../hooks/useInView";

type Props = { className?: string; children: ReactNode };

export function Reveal({ className, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref);
  return (
    <div ref={ref} className={className} data-seen={seen}>
      {children}
    </div>
  );
}
