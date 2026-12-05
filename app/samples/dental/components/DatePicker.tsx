import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import { type DayButtonProps, DayPicker, type Matcher } from "react-day-picker";
import { ja } from "react-day-picker/locale";
import { cx } from "~/samples/shared/cx";
import { startOfToday } from "~/samples/shared/dates";
import { CalendarIcon } from "./Icons";

const POP_WIDTH = 340;

const classNames = {
  root: "relative font-got text-14 leading-none font-normal tracking-none",
  months: "relative flex max-w-fit flex-wrap gap-8",
  month_caption: "flex h-10 content-center font-min text-15 leading-none font-semibold",
  caption_label: "relative z-1 inline-flex items-center gap-1.5 whitespace-nowrap",
  dropdowns: "relative inline-flex items-center gap-2",
  dropdown_root:
    "relative inline-flex items-center rounded-box border border-line py-1.5 pr-2 pl-2.5 has-focus-visible:border-ink has-focus-visible:shadow-focus",
  dropdown: "absolute inset-y-0 start-0 z-2 w-full cursor-auto appearance-none opacity-0",
  nav: "absolute top-0 end-0 flex h-10 items-center",
  button_previous:
    "relative inline-flex size-9 cursor-pointer appearance-none items-center justify-center aria-disabled:cursor-default aria-disabled:opacity-50",
  button_next:
    "relative inline-flex size-9 cursor-pointer appearance-none items-center justify-center aria-disabled:cursor-default aria-disabled:opacity-50",
  chevron: "inline-block size-3 fill-ink align-baseline",
  weekday: "py-2 text-center text-12 font-medium text-ink-2 first:text-sun last:text-sat",
  day: "size-10 p-px text-center",
  selected: "font-bold",
  today: "not-data-outside:text-sat",
  outside: "opacity-75",
  disabled: "not-data-selected:opacity-50",
  hidden: "invisible text-white",
};

const dayButton =
  "m-auto flex size-9 items-center justify-center rounded-circle focus-visible:shadow-focus focus-visible:outline-none disabled:cursor-default";

function DayButton({ day, modifiers, className, ...props }: DayButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (modifiers.focused) ref.current?.focus();
  }, [modifiers.focused]);
  return (
    <button
      ref={ref}
      className={cx(
        dayButton,
        modifiers.selected
          ? "cursor-pointer border-2 border-ink bg-ink text-white"
          : "cursor-pointer hover:not-disabled:bg-mist",
      )}
      {...props}
    />
  );
}

type Props = {
  selected: Date | undefined;
  onSelect: (date: Date) => void;
  dialogLabel: string;
  className: string;
  iconClassName: string;
  rootClassName?: string;
  label?: string;
  labelledBy?: string;
  children?: ReactNode;
  defaultMonth?: Date;
  startMonth?: Date;
  endMonth?: Date;
  disabled?: Matcher;
  years?: boolean;
  markToday?: boolean;
};

export function DatePicker({
  selected,
  onSelect,
  dialogLabel,
  className,
  iconClassName,
  rootClassName = "relative",
  label,
  labelledBy,
  children,
  defaultMonth,
  startMonth,
  endMonth,
  disabled,
  years = false,
  markToday = true,
}: Props) {
  const [open, setOpen] = useState(false);
  const [alignEnd, setAlignEnd] = useState(false);
  const [month, setMonth] = useState(() => defaultMonth ?? startOfToday());
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const popId = useId();

  useEffect(() => {
    if (!open) return;
    const close = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  const toggle = () => {
    if (!open) {
      setMonth(selected ?? defaultMonth ?? startOfToday());
      const left = root.current?.parentElement?.getBoundingClientRect().left ?? 0;
      setAlignEnd(left + POP_WIDTH > window.innerWidth);
    }
    setOpen(!open);
  };

  const close = () => {
    setOpen(false);
    button.current?.focus();
  };

  return (
    <div className={rootClassName} ref={root}>
      <button
        ref={button}
        type="button"
        className={className}
        aria-label={label}
        aria-labelledby={labelledBy}
        aria-expanded={open}
        aria-controls={popId}
        onClick={toggle}
      >
        {children}
        <CalendarIcon className={iconClassName} />
      </button>
      {open && (
        <div
          className={cx(
            "absolute top-pop z-20 rounded-box border border-line bg-paper px-4 pt-3.5 pb-3 shadow-pop",
            alignEnd ? "right-0" : "left-0",
          )}
          id={popId}
          role="dialog"
          aria-label={dialogLabel}
          onKeyDown={(event) => {
            if (event.key !== "Escape") return;
            event.stopPropagation();
            close();
          }}
        >
          <DayPicker
            mode="single"
            locale={ja}
            captionLayout={years ? "dropdown" : "label"}
            formatters={{ formatYearDropdown: (date) => `${date.getFullYear()}年` }}
            startMonth={startMonth}
            endMonth={endMonth}
            disabled={disabled}
            month={month}
            onMonthChange={setMonth}
            selected={selected}
            onSelect={(date) => {
              if (!date) return;
              onSelect(date);
              close();
            }}
            classNames={markToday ? classNames : { ...classNames, today: "" }}
            components={{ DayButton }}
            autoFocus
          />
        </div>
      )}
    </div>
  );
}
