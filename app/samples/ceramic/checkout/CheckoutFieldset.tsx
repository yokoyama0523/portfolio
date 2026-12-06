import type { ReactNode } from "react";
import { FieldLegend, FieldSet } from "../components/ui/field";

type Props = { legend: string; children: ReactNode };

export function CheckoutFieldset({ legend, children }: Props) {
  return (
    <FieldSet className="mb-6.5 min-w-0 gap-0">
      <FieldLegend className="mb-2.5 px-0.5 font-min font-normal tracking-20 legend:text-18">
        {legend}
      </FieldLegend>
      {children}
    </FieldSet>
  );
}
