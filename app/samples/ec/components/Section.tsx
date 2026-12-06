import type { ReactNode } from "react";
import { cn } from "../lib/utils";

type Props = {
  title: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function Section({ title, action, children, className }: Props) {
  return (
    <section className={cn("py-sec", className)}>
      <div className="mb-5.5 flex items-baseline justify-between">
        <h2 className="font-en text-12 font-normal tracking-20 uppercase">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}
