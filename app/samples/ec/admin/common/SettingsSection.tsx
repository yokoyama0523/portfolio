import type { ReactNode } from "react";
import { Card, CardContent } from "../../components/ui/card";

type Props = { title: string; lead?: string; children: ReactNode };

export function SettingsSection({ title, lead, children }: Props) {
  return (
    <section className="grid grid-cols-settings gap-8 border-b py-8 first:pt-0 last:border-b-0 max-md:grid-cols-one max-md:gap-4">
      <div>
        <h2 className="text-sm font-semibold">{title}</h2>
        {lead && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{lead}</p>}
      </div>
      <Card className="py-5 shadow-xs">
        <CardContent className="grid gap-5 px-5">{children}</CardContent>
      </Card>
    </section>
  );
}
