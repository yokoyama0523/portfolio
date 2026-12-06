import { type ReactNode, useId } from "react";
import { cn } from "../../lib/utils";
import { RadioGroupItem } from "../ui/radio-group";

type Props = {
  value: string;
  title: ReactNode;
  note?: ReactNode;
  disabled?: boolean;
  className?: string;
};

export function ChoiceTile({ value, title, note, disabled, className }: Props) {
  const id = useId();
  return (
    <label
      htmlFor={id}
      className={cn(
        "relative block cursor-pointer border border-line bg-w px-3.5 py-3 has-aria-checked:border-ink has-aria-checked:shadow-picked has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink has-disabled:cursor-not-allowed has-disabled:opacity-50",
        className,
      )}
    >
      <RadioGroupItem id={id} value={value} disabled={disabled} className="sr-only" />
      <span className="block font-medium">{title}</span>
      {note && <span className="block text-11.5 text-mute">{note}</span>}
    </label>
  );
}
