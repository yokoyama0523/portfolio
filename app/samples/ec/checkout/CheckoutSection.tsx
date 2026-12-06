import type { ReactNode } from "react";
import { FieldLegend, FieldSet } from "../components/ui/field";
import { cn } from "../lib/utils";

type Props = { legend: ReactNode; children: ReactNode; className?: string };

export function CheckoutSection({ legend, children, className }: Props) {
  return (
    <FieldSet className={cn("mb-7 gap-3", className)}>
      <FieldLegend className="mb-0 text-15 font-medium">{legend}</FieldLegend>
      {children}
    </FieldSet>
  );
}
