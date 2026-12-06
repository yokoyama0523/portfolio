import type { ReactNode } from "react";
import { FieldLegend, FieldSet } from "../components/ui/field";

type Props = { legend: string; hint?: string; children: ReactNode };

export function ReserveFieldset({ legend, hint, children }: Props) {
  return (
    <FieldSet className="mb-8 min-w-0 gap-0">
      <FieldLegend className="mb-3 px-0.5 font-min font-normal tracking-20 legend:text-18">
        {legend}
      </FieldLegend>
      {hint && <p className="mb-3 text-12 text-fg-2">{hint}</p>}
      {children}
    </FieldSet>
  );
}
