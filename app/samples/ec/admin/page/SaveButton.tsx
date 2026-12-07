import { Button } from "../../components/ui/button";
import { officeCommon } from "../../content/office/nav";

type Props = { dirty: boolean; onSave: () => void; label?: string };

export function SaveButton({ dirty, onSave, label = officeCommon.save }: Props) {
  return (
    <Button disabled={!dirty} onClick={onSave}>
      {label}
    </Button>
  );
}
