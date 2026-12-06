import { useId } from "react";
import { toast } from "sonner";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
import { legalFields, settingsPage } from "../../content/office/settings";
import { FormRow } from "../common/FormRow";
import { LeaveGuard } from "../common/LeaveGuard";
import { PageHeader } from "../common/PageHeader";
import { Panel } from "../common/Panel";
import { SaveBar } from "../common/SaveBar";
import type { ScreenProps } from "../screens";
import { useLegalSettings } from "./useLegalSettings";

const text = settingsPage.legal;

export function LegalSettings({ title }: ScreenProps) {
  const formId = useId();
  const legal = useLegalSettings();
  const { draft, set, dirty, reset } = legal;
  return (
    <>
      <PageHeader
        title={title}
        description={text.lead}
        actions={
          <Button
            variant="outline"
            onClick={() => {
              legal.fillFromStore();
              toast.success(text.filled);
            }}
          >
            {text.fromStore}
          </Button>
        }
      />
      <div className="grid grid-cols-two items-start gap-4 max-md:grid-cols-one">
        <Panel>
          <div className="grid gap-4">
            {legalFields.map((field) => {
              const id = `${formId}-${field.id}`;
              return (
                <FormRow key={field.id} id={id} label={field.label}>
                  {field.rows > 1 ? (
                    <Textarea
                      id={id}
                      rows={field.rows + 1}
                      value={draft[field.id] ?? ""}
                      onChange={(event) => set(field.id, event.target.value)}
                    />
                  ) : (
                    <Input
                      id={id}
                      value={draft[field.id] ?? ""}
                      onChange={(event) => set(field.id, event.target.value)}
                    />
                  )}
                </FormRow>
              );
            })}
          </div>
        </Panel>
        <Panel title={text.preview} className="sticky top-20 max-md:static">
          <h2 className="mb-4 text-sm font-semibold">{text.previewTitle}</h2>
          <dl className="grid text-xs">
            {legalFields.map((field) => (
              <div
                key={field.id}
                className="grid grid-cols-legal gap-x-4 gap-y-1 border-t py-2.5 max-sm:grid-cols-one"
              >
                <dt className="text-muted-foreground">{field.label}</dt>
                <dd className="leading-relaxed whitespace-pre-wrap">{draft[field.id]}</dd>
              </div>
            ))}
          </dl>
        </Panel>
      </div>
      <SaveBar
        dirty={dirty}
        onDiscard={reset}
        onSave={() => {
          legal.save();
          toast.success(settingsPage.saved);
        }}
      />
      <LeaveGuard when={dirty} />
    </>
  );
}
