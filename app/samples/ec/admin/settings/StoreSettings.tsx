import { useId } from "react";
import { toast } from "sonner";
import { Input } from "../../components/ui/input";
import { profileFields, settingsPage } from "../../content/office/settings";
import { cn } from "../../lib/utils";
import type { StoreProfile } from "../../store/office/types";
import { FormRow } from "../common/FormRow";
import { LeaveGuard } from "../common/LeaveGuard";
import { PageHeader } from "../common/PageHeader";
import { SaveBar } from "../common/SaveBar";
import { SettingsSection } from "../common/SettingsSection";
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
    <>
      <PageHeader title={title} description={text.lead} />
      <div>
        {groups.map((group) => (
          <SettingsSection key={group.title} title={group.title} lead={group.lead}>
            <div className="grid grid-cols-two gap-4 max-md:grid-cols-one">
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
          </SettingsSection>
        ))}
      </div>
      <SaveBar
        dirty={dirty}
        onDiscard={reset}
        onSave={() => {
          save();
          toast.success(settingsPage.saved);
        }}
      />
      <LeaveGuard when={dirty} />
    </>
  );
}
