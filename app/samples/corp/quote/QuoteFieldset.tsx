import type { ReactNode } from "react";
import { FieldDescription, FieldLegend, FieldSet } from "../components/ui/field";

type Props = { legend: string; hint?: string; children: ReactNode };

export function QuoteFieldset({ legend, hint, children }: Props) {
  return (
    <FieldSet className="mb-7 min-w-0 gap-0">
      <FieldLegend className="mb-2.5 px-0.5 font-min font-normal tracking-6 legend:text-17">
        {legend}
      </FieldLegend>
      {hint && (
        <FieldDescription className="mb-3 text-12 leading-body text-mute">{hint}</FieldDescription>
      )}
      {children}
    </FieldSet>
  );
}
