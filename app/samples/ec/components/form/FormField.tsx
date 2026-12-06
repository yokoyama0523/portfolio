import type { ReactNode } from "react";
import { cn } from "../../lib/utils";
import { Field, FieldError, FieldLabel } from "../ui/field";

type Props = {
  id: string;
  label: ReactNode;
  required?: string;
  error?: string;
  invalid?: boolean;
  wide?: boolean;
  className?: string;
  children: ReactNode;
};

export function FormField({
  id,
  label,
  required,
  error,
  invalid = false,
  wide = false,
  className,
  children,
}: Props) {
  return (
    <Field
      className={cn("gap-1.5", wide && "col-span-full", className)}
      data-invalid={invalid || undefined}
    >
      <FieldLabel htmlFor={id} className="block text-12 font-normal text-mute">
        {label}
        {required && <em className="ml-1.5 text-11 text-sale not-italic">{required}</em>}
      </FieldLabel>
      {children}
      {error && invalid && (
        <FieldError id={`${id}-error`} className="text-11.5 text-sale">
          {error}
        </FieldError>
      )}
    </Field>
  );
}
