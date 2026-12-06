import { type ReactNode, useId } from "react";
import { Field, FieldContent, FieldDescription, FieldLabel } from "../../components/ui/field";
import { Switch } from "../../components/ui/switch";

type Props = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: ReactNode;
  hint?: ReactNode;
  disabled?: boolean;
};

export function SwitchRow({ checked, onChange, label, hint, disabled }: Props) {
  const id = useId();
  return (
    <Field orientation="horizontal" data-disabled={disabled || undefined}>
      <Switch id={id} checked={checked} disabled={disabled} onCheckedChange={onChange} />
      <FieldContent>
        <FieldLabel htmlFor={id} className="font-normal">
          {label}
        </FieldLabel>
        {hint && <FieldDescription>{hint}</FieldDescription>}
      </FieldContent>
    </Field>
  );
}
