import type { ReactNode } from "react";
import { Checkbox } from "../ui/checkbox";

type Props = {
  id: string;
  checked: boolean;
  onChange: () => void;
  children: ReactNode;
};

export function FilterCheck({ id, checked, onChange, children }: Props) {
  return (
    <div className="flex items-center gap-2 py-1 text-12.5">
      <Checkbox
        id={id}
        checked={checked}
        onCheckedChange={onChange}
        className="size-3.5 rounded-none border-ink shadow-none aria-checked:bg-ink aria-checked:text-w"
      />
      <label htmlFor={id} className="flex cursor-pointer items-center gap-2">
        {children}
      </label>
    </div>
  );
}
