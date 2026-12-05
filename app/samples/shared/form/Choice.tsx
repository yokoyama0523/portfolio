import type { ReactNode } from "react";

type Props = {
  type: "radio" | "checkbox";
  name: string;
  value: string;
  checked: boolean;
  disabled?: boolean;
  onChange: () => void;
  className?: string;
  inputClassName?: string;
  children: ReactNode;
};

export function Choice({
  type,
  name,
  value,
  checked,
  disabled,
  onChange,
  className = "opt",
  inputClassName,
  children,
}: Props) {
  return (
    <label className={className}>
      <input
        type={type}
        name={name}
        value={value}
        checked={checked}
        disabled={disabled}
        onChange={onChange}
        className={inputClassName}
      />
      {children}
    </label>
  );
}
