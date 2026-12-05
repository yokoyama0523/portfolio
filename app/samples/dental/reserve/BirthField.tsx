import { cx } from "~/samples/shared/cx";
import { startOfToday } from "~/samples/shared/dates";
import { DatePicker } from "../components/DatePicker";
import { errorText, input, label as labelClass, required as requiredClass } from "./ui";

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

const openButton =
  "absolute top-1/2 right-1.5 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-box text-ink hover:bg-mist focus-visible:shadow-focus focus-visible:outline-none aria-expanded:bg-mist";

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
    <div className="relative">
      <label className={labelClass} htmlFor={id}>
        {label}
        {required && <em className={requiredClass}>{required}</em>}
      </label>
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          id={id}
          name={id}
          inputMode="numeric"
          autoComplete="bday"
          required={Boolean(required)}
          aria-invalid={invalid}
          aria-describedby={`${id}-error`}
          className={`${input} pr-14`}
          placeholder={placeholder}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
        <DatePicker
          className={openButton}
          iconClassName="size-5 fill-none stroke-current stroke-icon"
          rootClassName="static"
          label={open}
          dialogLabel={calendar}
          selected={parse(value)}
          onSelect={(date) => onChange(format(date))}
          defaultMonth={START_MONTH}
          startMonth={new Date(FIRST_YEAR, 0)}
          endMonth={today}
          disabled={{ after: today }}
          years
        />
      </div>
      <div className={cx(errorText, invalid ? "block" : "hidden")} id={`${id}-error`}>
        {error}
      </div>
    </div>
  );
}
