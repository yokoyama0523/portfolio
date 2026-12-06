import type { ReactNode } from "react";

export function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="text-h2 leading-relaxed font-medium tracking-4">{children}</h2>;
}
