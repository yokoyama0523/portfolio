import { Card } from "../../components/ui/card";
import { adminPage } from "../../content/admin";
import type { Day } from "./buildDay";

const text = adminPage.day.kpis;
const keys = ["total", "first", "arrived", "cancelled", "free"] as const;

export function DayKpis({ kpis }: { kpis: Day["kpis"] }) {
  return (
    <dl className="grid grid-cols-5 gap-3 max-md:grid-cols-3 max-md:gap-2">
      {keys.map((key) => (
        <Card key={key} className="gap-1 px-4 py-3 shadow-none max-md:px-3 max-md:py-2">
          <dt className="text-xs text-muted-foreground">{text[key]}</dt>
          <dd className="font-min text-2xl leading-tight font-semibold tabular-nums">
            {kpis[key]}
          </dd>
        </Card>
      ))}
    </dl>
  );
}
