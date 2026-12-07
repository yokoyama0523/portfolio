import { useId } from "react";
import { toast } from "sonner";
import { Input } from "../../components/ui/input";
import { profileFields, settingsPage } from "../../content/office/settings";
import { cn } from "../../lib/utils";
import type { StoreProfile } from "../../store/office/types";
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
import { useOfficeDraft } from "./useOfficeDraft";

const text = settingsPage.store;
const empty: StoreProfile = {};
type FieldId = (typeof profileFields)[number]["id"];

const groups: { title: string; lead: string; ids: FieldId[] }[] = [
  { ...text.sections.basics, ids: ["storeName", "company", "representative", "zip", "address"] },
  { ...text.sections.contact, ids: ["tel", "email", "hours"] },
  { ...text.sections.salon, ids: ["salon", "salonHours"] },
];
const wide: FieldId[] = ["address", "hours", "salon"];
const latin: FieldId[] = ["zip", "tel", "email"];

export function StoreSettings({ title }: ScreenProps) {
  const formId = useId();
  const { draft, set, dirty, reset, save } = useOfficeDraft("profile", empty);
  return (
    <Page>
      <PageTitle>{title}</PageTitle>
      <PageActionBar menu={<DiscardItem dirty={dirty} onDiscard={reset} />}>
        <SaveButton
          dirty={dirty}
          onSave={() => {
            save();
            toast.success(settingsPage.saved);
          }}
        />
      </PageActionBar>
      <PageLayout>
        {groups.map((group) => (
          <PageBlock key={group.title} title={group.title} description={group.lead}>
            <div className="grid gap-6">
              <div className="grid items-start gap-6 @md:grid-cols-2">
                {profileFields
                  .filter((field) => group.ids.includes(field.id))
                  .map((field) => (
                    <FormRow
                      key={field.id}
                      id={`${formId}-${field.id}`}
                      label={field.label}
                      className={cn(wide.includes(field.id) && "col-span-full")}
                    >
                      <Input
                        id={`${formId}-${field.id}`}
                        className={cn(latin.includes(field.id) && "font-en")}
                        value={draft[field.id] ?? ""}
                        onChange={(event) => set(field.id, event.target.value)}
                      />
                    </FormRow>
                  ))}
              </div>
            </div>
          </PageBlock>
        ))}
      </PageLayout>
      <LeaveGuard when={dirty} />
    </Page>
  );
}
