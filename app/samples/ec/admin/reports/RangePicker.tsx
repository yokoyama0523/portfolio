import { reportsPage } from "../../content/office/reports";

const text = reportsPage;

export function RangePicker({
  value,
  onChange,
}: {
  value: number;
  onChange: (days: number) => void;
}) {
  return (
    <fieldset className="flex justify-self-start rounded-tab border border-line bg-w p-0.5">
      <legend className="sr-only">{text.rangeLabel}</legend>
      {text.ranges.map((range) => (
        <label
          key={range.id}
          className="cursor-pointer rounded-tab px-3 py-1.5 text-12 text-mute transition-colors hover:text-ink input-checked:bg-ink input-checked:text-w input-focus:outline-2 input-focus:outline-ink"
        >
          <input
            type="radio"
            name="range"
            className="sr-only"
            checked={value === range.days}
            onChange={() => onChange(range.days)}
          />
          {range.label}
        </label>
      ))}
    </fieldset>
  );
}
