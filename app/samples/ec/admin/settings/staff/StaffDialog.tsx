import { useId, useState } from "react";
import { toast } from "sonner";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { settingsPage } from "../../../content/office/settings";
import type { Role, Staff } from "../../../store/office/types";
import { FilterSelect } from "../../common/FilterSelect";
import { FormDialog } from "../../common/FormDialog";
import { FormRow } from "../../common/FormRow";
import { SwitchRow } from "../../common/SwitchRow";
import { SELF } from "../useStaff";

const form = settingsPage.staff.form;

type Props = {
  member: Staff;
  isNew: boolean;
  roles: Role[];
  onSave: (member: Staff) => void;
  onClose: () => void;
};

export function StaffDialog({ member, isNew, roles, onSave, onClose }: Props) {
  const formId = useId();
  const field = (key: string) => `${formId}-${key}`;
  const [draft, setDraft] = useState(member);
  const [missing, setMissing] = useState(false);
  const isSelf = draft.email === SELF;
  const nameMissing = missing && !draft.name.trim();
  const emailMissing = missing && !draft.email.trim();
  const set = <K extends keyof Staff>(key: K, value: Staff[K]) => {
    setMissing(false);
    setDraft((current) => ({ ...current, [key]: value }));
  };

  return (
    <FormDialog
      open
      onOpenChange={(open) => open || onClose()}
      title={isNew ? form.title : form.editTitle}
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            {settingsPage.cancel}
          </Button>
          <Button type="submit" form={formId}>
            {isNew ? form.submit : form.save}
          </Button>
        </>
      }
    >
      <form
        id={formId}
        className="grid gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          const name = draft.name.trim();
          const email = draft.email.trim();
          if (!name || !email) {
            setMissing(true);
            return;
          }
          onSave({ ...draft, name, email });
          toast.success(isNew ? form.invited(email) : form.saved);
          onClose();
        }}
      >
        <FormRow
          id={field("name")}
          label={form.name}
          error={nameMissing ? form.needAll : undefined}
        >
          <Input
            id={field("name")}
            value={draft.name}
            aria-invalid={nameMissing || undefined}
            onChange={(event) => set("name", event.target.value)}
          />
        </FormRow>
        <FormRow
          id={field("email")}
          label={form.email}
          error={emailMissing ? form.needAll : undefined}
        >
          <Input
            id={field("email")}
            className="font-en"
            type="email"
            value={draft.email}
            disabled={!isNew}
            aria-invalid={emailMissing || undefined}
            onChange={(event) => set("email", event.target.value)}
          />
        </FormRow>
        <FormRow id={field("role")} label={form.role}>
          <FilterSelect
            id={field("role")}
            className="w-full"
            label={form.role}
            value={draft.role}
            disabled={isSelf}
            onChange={(value) => set("role", value)}
            options={roles.map((role) => ({ value: role.id, label: role.name }))}
          />
        </FormRow>
        {!isNew && (
          <SwitchRow
            checked={draft.active}
            disabled={isSelf}
            label={form.active}
            onChange={(active) => set("active", active)}
          />
        )}
      </form>
    </FormDialog>
  );
}
