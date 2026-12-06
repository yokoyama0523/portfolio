import type { ReactNode } from "react";
import { Field, FieldDescription, FieldError, FieldLabel } from "../../components/ui/field";
import { cn } from "../../lib/utils";

type Props = {
  id: string;
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  className?: string;
  children: ReactNode;
};

export function FormRow({ id, label, hint, error, className, children }: Props) {
  return (
    <Field className={cn("gap-2", className)} data-invalid={error ? true : undefined}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      {children}
      {error && <FieldError>{error}</FieldError>}
      {hint && <FieldDescription>{hint}</FieldDescription>}
    </Field>
  );
}
