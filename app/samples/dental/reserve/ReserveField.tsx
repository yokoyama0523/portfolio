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

export function ReserveField({ id, label, required, error, invalid, className, children }: Props) {
  return (
    <Field className={cn("gap-1.5", className)} data-invalid={invalid || undefined}>
      <FieldLabel htmlFor={id} className="text-13 leading-relaxed font-medium text-ink">
        {label}
        {required && (
          <em className="rounded-xs bg-ink px-1.75 py-px text-11 leading-normal tracking-8 text-white not-italic">
            {required}
          </em>
        )}
      </FieldLabel>
      {children}
      {invalid && error && (
        <FieldError id={`${id}-error`} className="text-12 leading-relaxed text-sun">
          {error}
        </FieldError>
      )}
    </Field>
  );
}
