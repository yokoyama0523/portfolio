import type { ComponentProps } from "react";
import { Input } from "../../components/ui/input";

type Props = Omit<ComponentProps<typeof Input>, "onChange" | "value" | "defaultValue"> & {
  value: string | number;
  onCommit: (value: string) => void;
};

export function CommitInput({ value, onCommit, ...props }: Props) {
  return (
    <Input
      key={value}
      defaultValue={value}
      onBlur={(event) => {
        if (event.target.value !== String(value)) onCommit(event.target.value);
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter") event.currentTarget.blur();
      }}
      {...props}
    />
  );
}
