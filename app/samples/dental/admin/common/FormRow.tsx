import type { ReactNode } from "react";
import { Field, FieldDescription, FieldError, FieldLabel } from "../../components/ui/field";
import { cn } from "../../lib/utils";

type Props = {
  id: string;
  label: string;
  hint?: ReactNode;
  error?: string;
  className?: string;
  children: ReactNode;
};

export function FormRow({ id, label, hint, error, className, children }: Props) {
  return (
    <Field className={cn("gap-2", className)} data-invalid={error ? true : undefined}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      {children}
      {hint && <FieldDescription id={`${id}-hint`}>{hint}</FieldDescription>}
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </Field>
  );
}
