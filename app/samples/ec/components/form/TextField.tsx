import type { HTMLInputTypeAttribute } from "react";
import { FormField } from "./FormField";
import { ShopInput } from "./ShopInput";

type Props = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: HTMLInputTypeAttribute;
  placeholder?: string;
  autoComplete?: string;
  required?: string;
  error?: string;
  invalid?: boolean;
  wide?: boolean;
  inputRef?: (element: HTMLInputElement | null) => void;
  className?: string;
};

export function TextField({
  id,
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  autoComplete,
  required,
  error,
  invalid = false,
  wide,
  inputRef,
  className,
}: Props) {
  return (
    <FormField
      id={id}
      label={label}
      required={required}
      error={error}
      invalid={invalid}
      wide={wide}
      className={className}
    >
      <ShopInput
        ref={inputRef}
        type={type}
        id={id}
        name={id}
        required={Boolean(required)}
        aria-invalid={invalid}
        aria-describedby={error && invalid ? `${id}-error` : undefined}
        placeholder={placeholder}
        autoComplete={autoComplete}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </FormField>
  );
}
