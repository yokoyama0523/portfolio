import type { ReactNode } from "react";
import { Field, FieldError, FieldLabel } from "../components/ui/field";

type Props = {
  id: string;
  label: string;
  required?: string;
  error?: string;
  invalid?: boolean;
  children: ReactNode;
};

export function QuoteField({ id, label, required, error, invalid, children }: Props) {
  return (
    <Field className="gap-1.5" data-invalid={invalid || undefined}>
      <FieldLabel
        htmlFor={id}
        className="gap-0 text-11 leading-body font-normal tracking-14 text-mute"
      >
        {label}
        {required && <em className="ml-1.5 text-10 text-err not-italic">{required}</em>}
      </FieldLabel>
      {children}
      {invalid && error && (
        <FieldError id={`${id}-error`} className="text-12 font-normal text-err">
          {error}
        </FieldError>
      )}
    </Field>
  );
}
