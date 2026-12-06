import { ToggleGroup, ToggleGroupItem } from "../../components/ui/toggle-group";
import { reportsPage } from "../../content/office/reports";

type Props = { value: string; onChange: (id: string) => void };

export function RangePicker({ value, onChange }: Props) {
  return (
    <ToggleGroup
      type="single"
      variant="outline"
      size="sm"
      value={value}
      onValueChange={(next) => next && onChange(next)}
      aria-label={reportsPage.rangeLabel}
    >
      {reportsPage.ranges.map((range) => (
        <ToggleGroupItem key={range.id} value={range.id} className="px-3">
          {range.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
