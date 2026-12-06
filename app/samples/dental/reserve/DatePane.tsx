import { Sentences } from "../components/Sentences";
import { Button } from "../components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "../components/ui/toggle-group";
import { reserve } from "../content/reserve";
import { jpDate, ymd } from "../lib/dates";
import { cn } from "../lib/utils";
import { useHours } from "../store/hours";
import {
  type Availability,
  availability,
  calendar,
  dayRange,
  rangeLabel,
  slotsFor,
} from "./calendar";
import { ReserveFieldset } from "./ReserveFieldset";
import { StepNav } from "./StepNav";
import { type ReserveForm, STEP } from "./useReserveForm";

const text = reserve.date;

const dayNameColor = (i: number) =>
  i === 0 ? "text-sun" : i === calendar.dayNames.length - 1 ? "text-sat" : "text-ink-2";

const dayMark: Record<Availability, string> = {
  ok: "after:content-open after:text-sky",
  few: "after:content-few after:text-sky",
  x: "after:content-closed after:text-ink-2",
};

function WeekButton({
  label,
  disabled,
  onClick,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <Button
      type="button"
      variant="outline"
      className="h-auto rounded-pill bg-paper px-4 py-2 font-got text-13 leading-snug font-normal text-ink shadow-none"
      disabled={disabled}
      onClick={onClick}
    >
      {label}
    </Button>
  );
}

function Calendar({ form }: { form: ReserveForm }) {
  const { today, weekStart, date, clinic, minutes } = form;
  if (!today || !weekStart || !clinic) return null;
  const days = dayRange(weekStart);
  return (
    <div>
      <div className="mb-3.5 flex items-center justify-between gap-3 font-min text-16 leading-normal font-semibold tracking-8 max-sm:flex-wrap">
        <WeekButton
          label={text.prev}
          disabled={!form.canGoBack}
          onClick={() => form.moveWeek(-1)}
        />
        <span className="max-sm:-order-1 max-sm:w-full">{rangeLabel(weekStart)}</span>
        <WeekButton
          label={text.next}
          disabled={!form.canGoForward}
          onClick={() => form.moveWeek(1)}
        />
      </div>
      <div className="grid grid-cols-week gap-1.5 max-sm:gap-1" aria-hidden="true">
        {calendar.dayNames.map((day, i) => (
          <span key={day} className={cn("pb-1 text-center text-12", dayNameColor(i))}>
            {day}
          </span>
        ))}
      </div>
      <ToggleGroup
        type="single"
        spacing={1}
        aria-label={text.legend}
        value={date ? ymd(date) : ""}
        onValueChange={(value) => {
          const picked = days.find((day) => ymd(day) === value);
          if (picked) form.pickDate(picked);
        }}
        className="grid w-full grid-cols-week gap-1.5 max-sm:gap-1"
      >
        {days.map((day) => {
          const state = availability(day, today, clinic, minutes);
          return (
            <ToggleGroupItem
              key={ymd(day)}
              value={ymd(day)}
              disabled={state === "x"}
              aria-label={`${jpDate(day)} ${reserve.availability[state]}`}
              className={cn(
                "aspect-square h-auto flex-col gap-0.5 rounded-box border border-line bg-paper px-1.5 py-px font-got text-15 leading-none tabular-nums after:text-11 after:leading-none hover:border-sky hover:bg-paper hover:text-ink disabled:bg-mist disabled:text-ink-2 disabled:opacity-60 on:border-ink on:bg-ink on:text-white on:after:text-white max-sm:text-14",
                dayMark[state],
              )}
            >
              {day.getDate()}
            </ToggleGroupItem>
          );
        })}
      </ToggleGroup>
    </div>
  );
}

function Slots({ form }: { form: ReserveForm }) {
  const { date, clinic, minutes } = form;
  if (!date || !clinic)
    return <p className="text-13 leading-note text-ink-2">{text.pickDayFirst}</p>;
  return (
    <ToggleGroup
      type="single"
      spacing={2}
      aria-label={text.timeLegend}
      value={form.time ?? ""}
      onValueChange={(value) => value && form.setTime(value)}
      className="grid w-full grid-cols-slots gap-2"
    >
      {slotsFor(date, clinic, minutes).map((slot) => (
        <ToggleGroupItem
          key={slot.time}
          value={slot.time}
          disabled={!slot.open}
          className="h-auto min-h-11 rounded-pill border border-line bg-paper px-1.5 py-px font-got text-14 leading-none tabular-nums hover:border-sky hover:bg-paper hover:text-ink disabled:text-ink-2 disabled:line-through disabled:opacity-40 on:border-ink on:bg-ink on:text-white"
        >
          {slot.time}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}

export function DatePane({ form }: { form: ReserveForm }) {
  const { closedText } = useHours();
  const { date, time } = form;
  const picked = date ? `${jpDate(date)}　${time ?? text.pickTime}` : text.nothingPicked;
  return (
    <section>
      <ReserveFieldset
        legend={text.legend}
        hint={<Sentences text={text.hint + text.closedHint(closedText)} />}
      >
        <Calendar form={form} />
      </ReserveFieldset>
      <ReserveFieldset legend={text.timeLegend}>
        <Slots form={form} />
        <div
          className="rounded-box bg-mist px-5 py-4 text-13 leading-relaxed text-ink-2"
          aria-live="polite"
        >
          {text.picked}
          <b className="mt-1 block font-min text-18 leading-normal font-semibold tracking-8 text-ink">
            {picked}
          </b>
        </div>
      </ReserveFieldset>
      <StepNav
        back={{ label: reserve.back, onClick: () => form.go(STEP.menu) }}
        next={{
          label: text.nextStep,
          disabled: !(date && time),
          onClick: () => form.go(STEP.contact),
        }}
      />
    </section>
  );
}
