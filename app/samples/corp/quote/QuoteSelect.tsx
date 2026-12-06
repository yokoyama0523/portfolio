import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { cn } from "../lib/utils";

const densities = {
  field: "min-h-12 px-3 py-2.5",
  cell: "min-h-10.5 px-2 py-1.75",
};

type Props = {
  id?: string;
  label?: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
  density?: keyof typeof densities;
  className?: string;
};

export function QuoteSelect({
  id,
  label,
  options,
  value,
  onChange,
  density = "field",
  className,
}: Props) {
  return (
    <Select name={id} value={value} onValueChange={onChange}>
      <SelectTrigger
        id={id}
        aria-label={label}
        className={cn(
          "w-full rounded-none border-line bg-white text-13.5 tracking-normal text-ink shadow-none focus-visible:border-ink",
          densities[density],
          className,
        )}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent className="rounded-none">
        {options.map((option) => (
          <SelectItem key={option} value={option} className="rounded-none text-13.5">
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
