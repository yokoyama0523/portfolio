import type { ReactNode } from "react";
import { Field, FieldError, FieldLabel } from "../components/ui/field";
import { cn } from "../lib/utils";

type Props = {
  id: string;
  label: string;
  required?: string;
  error?: string;
  invalid?: boolean;
  className?: string;
  children: ReactNode;
};

export function ConsultField({ id, label, required, error, invalid, className, children }: Props) {
  return (
    <Field className={cn("gap-1.5", className)} data-invalid={invalid || undefined}>
      <FieldLabel
        htmlFor={id}
        className="gap-0 text-12 leading-body font-normal tracking-8 text-mute"
      >
        {label}
        {required && <em className="ml-1.5 text-11 text-err not-italic">{required}</em>}
      </FieldLabel>
      {children}
      {invalid && error && (
        <FieldError id={`${id}-error`} className="text-12 text-err">
          {error}
        </FieldError>
      )}
    </Field>
  );
}
