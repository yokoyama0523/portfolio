import { RotateCcwIcon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "../../components/ui/button";
import { settingsPage } from "../../content/office/settings";
import { ConfirmButton } from "../common/ConfirmButton";
import { Page } from "../page/Page";
import { PageBlock } from "../page/PageBlock";
import { PageTitle } from "../page/PageTitle";
import { StatCard } from "../page/StatCard";
import type { ScreenProps } from "../screens";
import { useDataSettings } from "./useDataSettings";

const text = settingsPage.data;

export function DataSettings({ title }: ScreenProps) {
  const { counts, reset } = useDataSettings();
  const keys = Object.keys(counts) as (keyof typeof counts)[];
  return (
    <Page>
      <PageTitle>{title}</PageTitle>
      <PageBlock layout="bare" title={text.counts}>
        <div className="grid grid-cols-three gap-4 max-md:grid-cols-two">
          {keys.map((key) => (
            <StatCard key={key} label={text.labels[key]} value={text.unit(counts[key])} />
          ))}
        </div>
      </PageBlock>
      <PageBlock title={text.reset} description={text.resetText} className="border-destructive/30">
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
      </PageBlock>
    </Page>
  );
}
