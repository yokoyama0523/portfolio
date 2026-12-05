import { useId } from "react";
import { cx } from "~/samples/shared/cx";
import { jpDate, ymd } from "~/samples/shared/dates";
import { DatePicker } from "../components/DatePicker";
import { adminPage } from "../content/admin";
import { fieldName } from "./ui";

const text = adminPage.datePicker;

const parse = (value: string) => {
  if (!value) return undefined;
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d);
};

const trigger =
  "flex min-h-9.5 w-full min-w-picker cursor-pointer items-center justify-between gap-2.5 rounded-box border bg-paper px-2.5 text-left text-ink focus-visible:shadow-focus focus-visible:outline-none aria-expanded:shadow-focus";

export function DateInput({
  label,
  value,
  onChange,
  invalid = false,
  hideLabel = false,
  className,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  invalid?: boolean;
  hideLabel?: boolean;
  className?: string;
}) {
  const id = useId();
  const date = parse(value);
  return (
    <div className={className}>
      <span id={id} className={hideLabel ? "sr-only" : fieldName}>
        {label}
      </span>
      <DatePicker
        className={cx(
          trigger,
          invalid
            ? "border-sun"
            : "border-line hover:border-sky focus-visible:border-ink aria-expanded:border-ink",
        )}
        iconClassName="size-4.5 flex-none fill-none stroke-current stroke-icon"
        labelledBy={`${id} ${id}-value`}
        dialogLabel={text.calendar(label)}
        selected={date}
        onSelect={(picked) => onChange(ymd(picked))}
        markToday={false}
      >
        <span id={`${id}-value`} className={date ? undefined : "text-ink-2"}>
          {date ? `${date.getFullYear()}年${jpDate(date)}` : text.empty}
        </span>
      </DatePicker>
    </div>
  );
}
