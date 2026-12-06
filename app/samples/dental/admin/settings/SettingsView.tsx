import { RotateCcwIcon } from "lucide-react";
import { Button } from "../../components/ui/button";
import { FieldError } from "../../components/ui/field";
import { adminPage } from "../../content/admin";
import type { Settings } from "../../store/clinic";
import { ConfirmButton } from "../common/ConfirmButton";
import { LeaveGuard } from "../common/LeaveGuard";
import { PageHeader } from "../common/PageHeader";
import { Panel } from "../common/Panel";
import { HolidaySettings } from "./HolidaySettings";
import { SlotSettings } from "./SlotSettings";
import { useSettingsDraft } from "./useSettingsDraft";
import { WeekHours } from "./WeekHours";

const text = adminPage.settings;

type Props = { title: string; description: string; settings: Settings };

export function SettingsView({ title, description, settings }: Props) {
  const draft = useSettingsDraft(settings);
  return (
    <>
      <LeaveGuard when={draft.dirty} />
      <PageHeader
        title={title}
        description={description}
        actions={
          <>
            {draft.dirty && (
              <Button variant="ghost" onClick={draft.discard}>
                {text.discard}
              </Button>
            )}
            <Button disabled={!draft.dirty || draft.errors.length > 0} onClick={draft.save}>
              {text.save}
            </Button>
          </>
        }
      />
      {draft.errors.length > 0 && (
        <FieldError className="rounded-md border border-sun bg-paper px-4 py-3">
          <ul className="grid gap-1">
            {draft.errors.map((error) => (
              <li key={error}>{error}</li>
            ))}
          </ul>
        </FieldError>
      )}
      <WeekHours settings={draft} />
      <SlotSettings settings={draft} />
      <HolidaySettings settings={draft} />
      <Panel title={text.resetTitle} description={text.resetLead}>
        <ConfirmButton
          title={text.reset}
          description={text.resetConfirm}
          confirm={text.reset}
          destructive
          onConfirm={draft.reset}
        >
          <Button variant="outline">
            <RotateCcwIcon />
            {text.reset}
          </Button>
        </ConfirmButton>
      </Panel>
    </>
  );
}
