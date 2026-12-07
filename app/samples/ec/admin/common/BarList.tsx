import type { ReactNode } from "react";
import { Progress } from "../../components/ui/progress";

export type BarRow = { id: string; label: ReactNode; value: number; display: ReactNode };

export function BarList({ rows, max }: { rows: BarRow[]; max?: number }) {
  const top = max ?? Math.max(1, ...rows.map((row) => row.value));
  return (
    <ul className="grid gap-3">
      {rows.map((row) => (
        <li
          key={row.id}
          className="grid grid-cols-two items-center gap-x-3 gap-y-1.5 text-sm @md:grid-cols-bar"
        >
          <span className="truncate">{row.label}</span>
          <Progress
            value={(row.value / top) * 100}
            className="order-last col-span-2 h-1.5 @md:order-none @md:col-span-1"
            aria-hidden="true"
          />
          <span className="text-right font-en tabular-nums">{row.display}</span>
        </li>
      ))}
    </ul>
  );
}
