import type { ReactNode, Ref } from "react";
import { cn } from "../../lib/utils";

const sizes = {
  hero: "min-h-screen py-30 max-md:min-h-0 max-md:py-16",
  tall: "min-h-screen border-t border-line py-30 max-md:min-h-0 max-md:py-16",
  short: "min-h-0 border-t border-line py-24",
};

type Props = {
  id?: string;
  label?: string;
  sectionRef: Ref<HTMLElement>;
  size: keyof typeof sizes;
  children: ReactNode;
};

export function Panel({ id, label, sectionRef, size, children }: Props) {
  return (
    <section
      ref={sectionRef}
      id={id}
      aria-label={label}
      className={cn("flex flex-col justify-center", sizes[size])}
    >
      {children}
    </section>
  );
}
