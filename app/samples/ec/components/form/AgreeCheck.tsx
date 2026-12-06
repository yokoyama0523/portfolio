import type { ReactNode } from "react";
import { cn } from "../../lib/utils";
import { Checkbox } from "../ui/checkbox";

type Props = {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  invalid?: boolean;
  children: ReactNode;
  className?: string;
};

export function AgreeCheck({ id, checked, onChange, invalid, children, className }: Props) {
  return (
    <div className={cn("my-3.5 flex items-start gap-2.5 text-12.5", className)}>
      <Checkbox
        id={id}
        checked={checked}
        aria-invalid={invalid || undefined}
        onCheckedChange={(value) => onChange(value === true)}
        className="mt-0.5 rounded-none border-ink shadow-none aria-checked:border-ink aria-checked:bg-ink aria-checked:text-w"
      />
      <label htmlFor={id} className="leading-cozy">
        {children}
      </label>
    </div>
  );
}
