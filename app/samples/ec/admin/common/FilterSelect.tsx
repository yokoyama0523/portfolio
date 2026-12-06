import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { cn } from "../../lib/utils";

const ALL = "__all";

type Option = { value: string; label: string };

type Props = {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  options: Option[];
  label: string;
  allLabel?: string;
  disabled?: boolean;
  className?: string;
};

export function FilterSelect({
  id,
  value,
  onChange,
  options,
  label,
  allLabel,
  disabled,
  className,
}: Props) {
  return (
    <Select
      value={value === "" && allLabel ? ALL : value}
      onValueChange={(next) => onChange(next === ALL ? "" : next)}
      disabled={disabled}
    >
      <SelectTrigger
        id={id}
        className={cn("h-9 min-w-36 bg-background", className)}
        aria-label={id ? undefined : label}
      >
        <SelectValue placeholder={label} />
      </SelectTrigger>
      <SelectContent>
        {allLabel && <SelectItem value={ALL}>{allLabel}</SelectItem>}
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
