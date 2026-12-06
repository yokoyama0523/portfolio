import { ToggleGroup, ToggleGroupItem } from "../../components/ui/toggle-group";

type Option<T extends string> = { id: T; label: string };

type Props<T extends string> = {
  label: string;
  value: T;
  options: readonly Option<T>[];
  onChange: (value: T) => void;
};

export function SegmentFilter<T extends string>({ label, value, options, onChange }: Props<T>) {
  return (
    <ToggleGroup
      type="single"
      variant="outline"
      aria-label={label}
      value={value}
      onValueChange={(next) => {
        const found = options.find((option) => option.id === next);
        if (found) onChange(found.id);
      }}
      className="bg-background"
    >
      {options.map((option) => (
        <ToggleGroupItem key={option.id} value={option.id} className="px-3.5">
          {option.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
