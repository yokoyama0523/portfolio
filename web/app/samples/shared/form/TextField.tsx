import type { HTMLInputTypeAttribute } from "react";

export type FieldClasses = { label: string; required: string; input: string; error: string };

type Props = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: HTMLInputTypeAttribute;
  placeholder?: string;
  required?: string;
  error?: string;
  invalid?: boolean;
  inputRef?: (element: HTMLInputElement | null) => void;
  className?: string;
  classes?: FieldClasses;
};

export function TextField({
  id,
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  required,
  error,
  invalid = false,
  inputRef,
  className,
  classes,
}: Props) {
  const inputClass = classes ? classes.input : invalid ? "bad" : undefined;
  return (
    <div className={className}>
      <label className={classes?.label ?? "t"} htmlFor={id}>
        {label}
        {required && <em className={classes?.required}>{required}</em>}
      </label>
      <input
        ref={inputRef}
        type={type}
        id={id}
        name={id}
        required={Boolean(required)}
        aria-invalid={invalid}
        aria-describedby={error ? `${id}-error` : undefined}
        className={inputClass}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {error && (
        <div className={classes?.error ?? "errmsg"} id={`${id}-error`}>
          {error}
        </div>
      )}
    </div>
  );
}
