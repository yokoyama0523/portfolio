import { RotateCcwIcon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "../../components/ui/button";
import { settingsPage } from "../../content/office/settings";
import { ConfirmButton } from "../common/ConfirmButton";
import { KpiCard } from "../common/KpiCard";
import { PageHeader } from "../common/PageHeader";
import { Panel } from "../common/Panel";
import type { ScreenProps } from "../screens";
import { useDataSettings } from "./useDataSettings";

const text = settingsPage.data;

export function DataSettings({ title }: ScreenProps) {
  const { counts, reset } = useDataSettings();
  const keys = Object.keys(counts) as (keyof typeof counts)[];
  return (
    <>
      <PageHeader title={title} description={text.lead} />
      <section className="grid gap-3">
        <h2 className="text-sm font-semibold">{text.counts}</h2>
        <div className="grid grid-cols-three gap-3 max-md:grid-cols-two">
          {keys.map((key) => (
            <KpiCard key={key} label={text.labels[key]} value={text.unit(counts[key])} />
          ))}
        </div>
      </section>
      <Panel className="border-destructive/30">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">
            {text.resetText}
          </p>
          <ConfirmButton
            title={text.reset}
            description={text.confirm}
            confirm={text.reset}
            destructive
            onConfirm={() => {
              reset();
              toast.success(text.done);
            }}
          >
            <Button variant="destructive">
              <RotateCcwIcon />
              {text.reset}
            </Button>
          </ConfirmButton>
        </div>
      </Panel>
    </>
  );
}
