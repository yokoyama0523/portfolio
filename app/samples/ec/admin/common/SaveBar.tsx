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
    <div className="sticky bottom-0 z-2 mt-2 flex items-center justify-end gap-2 border-t bg-background/95 py-3 backdrop-blur-header max-md:pb-safe-12">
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
