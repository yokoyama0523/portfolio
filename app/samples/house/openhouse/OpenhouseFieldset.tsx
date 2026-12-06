import type { ReactNode } from "react";
import { FieldLegend, FieldSet } from "../components/ui/field";

type Props = { legend: string; hint?: string; children: ReactNode };

export function OpenhouseFieldset({ legend, hint, children }: Props) {
  return (
    <FieldSet className="mb-7.5 min-w-0 gap-0">
      <FieldLegend className="mb-2.5 px-0.5 font-min tracking-8 legend:text-20">
        {legend}
      </FieldLegend>
      {hint && <p className="mb-3 text-12 text-mute">{hint}</p>}
      {children}
    </FieldSet>
  );
}
