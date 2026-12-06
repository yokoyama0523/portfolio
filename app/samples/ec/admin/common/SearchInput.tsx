import { SearchIcon } from "lucide-react";
import { InputGroup, InputGroupAddon, InputGroupInput } from "../../components/ui/input-group";
import { cn } from "../../lib/utils";

type Props = {
  value: string;
  onChange: (value: string) => void;
  label: string;
  className?: string;
};

export function SearchInput({ value, onChange, label, className }: Props) {
  return (
    <InputGroup className={cn("h-9 bg-background", className)}>
      <InputGroupInput
        type="search"
        placeholder={label}
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
    </InputGroup>
  );
}
