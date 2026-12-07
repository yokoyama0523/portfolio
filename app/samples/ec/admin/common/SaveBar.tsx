import { Button } from "../../components/ui/button";
import { officeCommon } from "../../content/office/nav";

type Props = {
  dirty: boolean;
  onSave: () => void;
  onDiscard: () => void;
  label?: string;
  note?: string;
};

export function SaveBar({
  dirty,
  onSave,
  onDiscard,
  label = officeCommon.save,
  note = officeCommon.unsaved,
}: Props) {
  return (
    <div className="flex items-center justify-end gap-2 print:hidden">
      {dirty && <span className="mr-auto text-sm text-muted-foreground">{note}</span>}
      <Button variant="outline" disabled={!dirty} onClick={onDiscard}>
        {officeCommon.discard}
      </Button>
      <Button disabled={!dirty} onClick={onSave}>
        {label}
      </Button>
    </div>
  );
}
