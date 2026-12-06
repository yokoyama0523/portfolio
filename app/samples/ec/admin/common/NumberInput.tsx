import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "../../components/ui/input-group";
import { cn } from "../../lib/utils";
import { toNumber } from "../stats";

type Props = {
  id?: string;
  label?: string;
  value: number;
  onChange: (value: number) => void;
  unit: string;
  grouped?: boolean;
  min?: number;
  disabled?: boolean;
  className?: string;
};

export function NumberInput({
  id,
  label,
  value,
  onChange,
  unit,
  grouped = true,
  min = 0,
  disabled,
  className,
}: Props) {
  return (
    <InputGroup className={cn("bg-background", className)}>
      <InputGroupInput
        id={id}
        type="text"
        inputMode="numeric"
        disabled={disabled}
        aria-label={label}
        className="text-right font-en tabular-nums"
        value={grouped ? value.toLocaleString("ja-JP") : String(value)}
        onChange={(event) => onChange(Math.max(min, toNumber(event.target.value)))}
      />
      <InputGroupAddon align="inline-end">
        <InputGroupText>{unit}</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  );
}
