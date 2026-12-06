import { type ReactNode, useRef } from "react";
import { useInView } from "../lib/useInView";

const options = { threshold: 0.1 };

type Props = { className?: string; children: ReactNode; as?: "div" | "article"; id?: string };

export function Reveal({ className, children, as: Tag = "div", id }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, options);
  return (
    <Tag ref={ref} id={id} className={className} data-seen={seen || undefined}>
      {children}
    </Tag>
  );
}
