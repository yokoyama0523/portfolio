import { CalendarIcon } from "lucide-react";
import { DatePicker } from "../components/DatePicker";
import { Button } from "../components/ui/button";
import { startOfToday } from "../lib/dates";
import { ReserveField } from "./ReserveField";
import { ReserveInput } from "./ReserveInput";

type Props = {
  id: string;
  label: string;
  placeholder: string;
  error: string;
  open: string;
  calendar: string;
  required?: string;
  invalid: boolean;
  inputRef: (element: HTMLInputElement | null) => void;
  value: string;
  onChange: (value: string) => void;
};

const FIRST_YEAR = 1920;
const START_MONTH = new Date(1990, 0);

const parse = (value: string) => {
  const match = value.match(/^(\d{4})\D(\d{1,2})\D(\d{1,2})/);
  if (!match) return undefined;
  const [year, month, day] = match.slice(1).map(Number);
  const date = new Date(year, month - 1, day);
  return date.getMonth() === month - 1 ? date : undefined;
};

const format = (date: Date) =>
  `${date.getFullYear()}/${String(date.getMonth() + 1).padStart(2, "0")}/${String(date.getDate()).padStart(2, "0")}`;

export function BirthField({
  id,
  label,
  placeholder,
  error,
  open,
  calendar,
  required,
  invalid,
  inputRef,
  value,
  onChange,
}: Props) {
  const today = startOfToday();
  return (
    <ReserveField id={id} label={label} required={required} error={error} invalid={invalid}>
      <div className="relative">
        <ReserveInput
          ref={inputRef}
          id={id}
          name={id}
          inputMode="numeric"
          autoComplete="bday"
          required={Boolean(required)}
          aria-invalid={invalid}
          aria-describedby={invalid ? `${id}-error` : undefined}
          className="pr-14"
          placeholder={placeholder}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
        <DatePicker
          align="end"
          dialogLabel={calendar}
          selected={parse(value)}
          onSelect={(date) => onChange(format(date))}
          defaultMonth={START_MONTH}
          startMonth={new Date(FIRST_YEAR, 0)}
          endMonth={today}
          disabled={{ after: today }}
          years
        >
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={open}
            className="absolute top-1/2 right-1.5 size-10 -translate-y-1/2 rounded-box text-ink hover:bg-mist aria-expanded:bg-mist"
          >
            <CalendarIcon className="size-5" />
          </Button>
        </DatePicker>
      </div>
    </ReserveField>
  );
}
