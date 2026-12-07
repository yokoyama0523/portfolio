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
    <div className="sticky bottom-0 z-10 -mx-6 -mb-6 flex items-center justify-end gap-2 border-t bg-background px-6 py-3 max-md:-mx-4 max-md:-mb-4 max-md:px-4 max-md:pb-safe-12 print:hidden">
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
