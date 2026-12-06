import type { ReactNode } from "react";

export function KpiGrid({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-kpi gap-3">{children}</div>;
}
