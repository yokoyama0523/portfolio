import { ToggleGroup, ToggleGroupItem } from "../components/ui/toggle-group";

type Props = {
  label: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
};

export function Chips({ label, options, value, onChange }: Props) {
  return (
    <ToggleGroup
      type="single"
      spacing={2}
      aria-label={label}
      value={value}
      onValueChange={(next) => next && onChange(next)}
      className="w-full flex-wrap gap-2.5"
    >
      {options.map((option) => (
        <ToggleGroupItem
          key={option}
          value={option}
          className="h-auto rounded-none border border-line bg-white px-4 py-2.5 text-13 font-light hover:bg-white hover:text-fg on:border-fg on:bg-fg on:text-white"
        >
          {option}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
