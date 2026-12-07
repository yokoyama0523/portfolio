import { useId } from "react";
import { toast } from "sonner";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
import { legalFields, settingsPage } from "../../content/office/settings";
import { FormRow } from "../common/FormRow";
import { LeaveGuard } from "../common/LeaveGuard";
import { DiscardItem } from "../page/DiscardItem";
import { Page } from "../page/Page";
import { PageActionBar } from "../page/PageActionBar";
import { PageBlock } from "../page/PageBlock";
import { PageLayout } from "../page/PageLayout";
import { PageTitle } from "../page/PageTitle";
import { SaveButton } from "../page/SaveButton";
import type { ScreenProps } from "../screens";
import { useLegalSettings } from "./useLegalSettings";

const text = settingsPage.legal;

export function LegalSettings({ title }: ScreenProps) {
  const formId = useId();
  const legal = useLegalSettings();
  const { draft, set, dirty, reset } = legal;
  return (
    <Page>
      <PageTitle>{title}</PageTitle>
      <PageActionBar menu={<DiscardItem dirty={dirty} onDiscard={reset} />}>
        <Button
          variant="outline"
          onClick={() => {
            legal.fillFromStore();
            toast.success(text.filled);
          }}
        >
          {text.fromStore}
        </Button>
        <SaveButton
          dirty={dirty}
          onSave={() => {
            legal.save();
            toast.success(settingsPage.saved);
          }}
        />
      </PageActionBar>
      <PageLayout>
        <PageBlock column="main" title={text.fieldsTitle} description={text.lead}>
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
        </PageBlock>
        <PageBlock column="main" title={text.preview}>
          <h3 className="mb-4 text-sm font-semibold">{text.previewTitle}</h3>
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
        </PageBlock>
      </PageLayout>
      <LeaveGuard when={dirty} />
    </Page>
  );
}
