import type { ReactNode } from "react";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "../../components/ui/card";

type Props = { label: ReactNode; value: ReactNode; note?: ReactNode };

export function KpiCard({ label, value, note }: Props) {
  return (
    <Card className="gap-2 py-4 shadow-xs">
      <CardHeader className="gap-1.5 px-5">
        <CardDescription>{label}</CardDescription>
        <CardTitle className="font-en text-24 font-semibold tracking-tight tabular-nums max-sm:text-xl">
          {value}
        </CardTitle>
      </CardHeader>
      {note && (
        <CardFooter className="px-5 text-xs text-muted-foreground tabular-nums">{note}</CardFooter>
      )}
    </Card>
  );
}
