import type { ReactNode } from "react";

export function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="font-min text-h2 leading-normal font-bold tracking-6">{children}</h2>;
}
