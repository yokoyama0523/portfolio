import { RotateCcwIcon } from "lucide-react";
import { DropdownMenuItem } from "../../components/ui/dropdown-menu";
import { officeCommon } from "../../content/office/nav";

type Props = { dirty: boolean; onDiscard: () => void };

export function DiscardItem({ dirty, onDiscard }: Props) {
  return (
    <DropdownMenuItem disabled={!dirty} onSelect={onDiscard}>
      <RotateCcwIcon />
      {officeCommon.discard}
    </DropdownMenuItem>
  );
}
