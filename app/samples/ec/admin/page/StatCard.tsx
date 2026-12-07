import { ArrowDownIcon, ArrowUpIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Card, CardAction, CardContent, CardHeader } from "../../components/ui/card";
import { cn } from "../../lib/utils";

type Delta = { value: number; goodWhen?: "up" | "down" };

type Props = {
  label: ReactNode;
  value: ReactNode;
  description?: ReactNode;
  delta?: Delta;
  action?: ReactNode;
};

const outcomes = {
  good: "text-ok",
  bad: "text-sale",
  flat: "text-muted-foreground",
};

function DeltaText({ value, goodWhen = "up" }: Delta) {
  const direction = value > 0 ? "up" : value < 0 ? "down" : "flat";
  const outcome = direction === "flat" ? "flat" : direction === goodWhen ? "good" : "bad";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 font-en text-xs font-medium tabular-nums",
        outcomes[outcome],
      )}
    >
      {direction === "up" && <ArrowUpIcon aria-hidden="true" className="size-3" />}
      {direction === "down" && <ArrowDownIcon aria-hidden="true" className="size-3" />}
      {value > 0 ? "+" : ""}
      {value}%
    </span>
  );
}

export function StatCard({ label, value, description, delta, action }: Props) {
  return (
    <Card className="border-border/60 shadow-none">
      <CardHeader>
        <div className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
          {label}
        </div>
        {action && <CardAction>{action}</CardAction>}
      </CardHeader>
      <CardContent className="flex flex-col gap-1">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <span className="font-en text-2xl font-semibold tabular-nums">{value}</span>
          {delta && <DeltaText {...delta} />}
        </div>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </CardContent>
    </Card>
  );
}
