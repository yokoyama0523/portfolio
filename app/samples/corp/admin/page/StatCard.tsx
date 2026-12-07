import type { ReactNode } from "react";
import { Card, CardContent, CardHeader } from "../../components/ui/card";
import { cn } from "../../lib/utils";

const tones = {
  plain: "text-muted-foreground",
  alert: "font-medium text-err",
};

type Props = {
  label: ReactNode;
  value: ReactNode;
  note?: ReactNode;
  tone?: keyof typeof tones;
};

export function StatCard({ label, value, note, tone = "plain" }: Props) {
  return (
    <Card className="gap-2 py-4 shadow-none sm:py-5">
      <CardHeader className="px-4 text-sm font-medium text-muted-foreground sm:px-5">
        {label}
      </CardHeader>
      <CardContent className="grid gap-1 px-4 sm:px-5">
        <span className="text-xl font-bold tabular-nums sm:text-2xl">{value}</span>
        {note && <span className={cn("text-xs", tones[tone])}>{note}</span>}
      </CardContent>
    </Card>
  );
}
