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

export function CheckoutField({ id, label, required, error, invalid, className, children }: Props) {
  return (
    <Field className={cn("gap-1.5", className)} data-invalid={invalid || undefined}>
      <FieldLabel
        htmlFor={id}
        className="gap-0 text-11 leading-body font-normal tracking-14 text-fg-2"
      >
        {label}
        {required && <em className="ml-1.5 text-10 text-fg not-italic">{required}</em>}
      </FieldLabel>
      {children}
      {invalid && error && (
        <FieldError id={`${id}-error`} className="text-11.5 font-normal text-fg">
          {error}
        </FieldError>
      )}
    </Field>
  );
}
