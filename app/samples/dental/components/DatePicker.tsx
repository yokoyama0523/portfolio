import { type ReactNode, useState } from "react";
import type { Matcher } from "react-day-picker";
import { ja } from "react-day-picker/locale";
import { startOfToday } from "../lib/dates";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";

type Props = {
  selected: Date | undefined;
  onSelect: (date: Date) => void;
  dialogLabel: string;
  children: ReactNode;
  align?: "start" | "end";
  defaultMonth?: Date;
  startMonth?: Date;
  endMonth?: Date;
  disabled?: Matcher;
  years?: boolean;
};

export function DatePicker({
  selected,
  onSelect,
  dialogLabel,
  children,
  align = "start",
  defaultMonth,
  startMonth,
  endMonth,
  disabled,
  years = false,
}: Props) {
  const [open, setOpen] = useState(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>{children}</PopoverTrigger>
      <PopoverContent className="w-auto p-0" align={align} aria-label={dialogLabel}>
        <Calendar
          mode="single"
          locale={ja}
          captionLayout={years ? "dropdown" : "label"}
          formatters={{ formatYearDropdown: (date) => `${date.getFullYear()}年` }}
          defaultMonth={selected ?? defaultMonth ?? startOfToday()}
          startMonth={startMonth}
          endMonth={endMonth}
          disabled={disabled}
          selected={selected}
          onSelect={(date) => {
            if (!date) return;
            onSelect(date);
            setOpen(false);
          }}
          autoFocus
        />
      </PopoverContent>
    </Popover>
  );
}
