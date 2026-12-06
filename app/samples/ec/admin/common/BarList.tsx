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
          className="grid grid-cols-bar items-center gap-3 text-sm max-md:grid-cols-two"
        >
          <span className="truncate">{row.label}</span>
          <Progress
            value={(row.value / top) * 100}
            className="h-1.5 max-md:order-last max-md:col-span-2"
            aria-hidden="true"
          />
          <span className="text-right font-en tabular-nums">{row.display}</span>
        </li>
      ))}
    </ul>
  );
}
