import { CalendarIcon } from "lucide-react";
import { DatePicker } from "../components/DatePicker";
import { Button } from "../components/ui/button";
import { adminPage } from "../content/admin";
import { fromYmd, jpDate, ymd } from "../lib/dates";
import { cn } from "../lib/utils";

const text = adminPage.datePicker;

type Props = {
  id?: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  invalid?: boolean;
  className?: string;
};

export function DateInput({ id, label, value, onChange, invalid = false, className }: Props) {
  const date = value ? fromYmd(value) : undefined;
  return (
    <DatePicker
      dialogLabel={text.calendar(label)}
      selected={date}
      onSelect={(picked) => onChange(ymd(picked))}
    >
      <Button
        id={id}
        type="button"
        variant="outline"
        aria-invalid={invalid || undefined}
        className={cn(
          "w-full min-w-picker justify-between font-normal",
          !date && "text-muted-foreground",
          className,
        )}
      >
        {date ? `${date.getFullYear()}年${jpDate(date)}` : text.empty}
        <CalendarIcon className="text-muted-foreground" />
      </Button>
    </DatePicker>
  );
}
