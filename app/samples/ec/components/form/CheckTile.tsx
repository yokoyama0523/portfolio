import type { ReactNode } from "react";
import { cn } from "../../lib/utils";
import { Checkbox } from "../ui/checkbox";

type Props = {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  title: ReactNode;
  note?: ReactNode;
  className?: string;
};

export function CheckTile({ id, checked, onChange, title, note, className }: Props) {
  return (
    <label
      htmlFor={id}
      className={cn(
        "relative block cursor-pointer border border-line bg-w px-3.5 py-3 has-aria-checked:border-ink has-aria-checked:shadow-picked has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink",
        className,
      )}
    >
      <Checkbox
        id={id}
        checked={checked}
        onCheckedChange={(value) => onChange(value === true)}
        className="sr-only"
      />
      <span className="block font-medium">{title}</span>
      {note && <span className="block text-11.5 text-mute">{note}</span>}
    </label>
  );
}
