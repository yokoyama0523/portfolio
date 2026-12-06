import type { ReactNode } from "react";
import { FieldDescription, FieldLegend, FieldSet } from "../components/ui/field";

type Props = { legend: string; hint?: ReactNode; children: ReactNode };

export function ReserveFieldset({ legend, hint, children }: Props) {
  return (
    <FieldSet className="mb-12 min-w-0 gap-4.5">
      <FieldLegend className="mb-4 font-min legend:text-20 leading-relaxed font-semibold tracking-12">
        {legend}
      </FieldLegend>
      {hint && (
        <FieldDescription className="text-13 leading-note text-ink-2">{hint}</FieldDescription>
      )}
      {children}
    </FieldSet>
  );
}
