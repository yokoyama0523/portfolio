import { TextButton } from "../components/TextButton";
import { ToggleGroup, ToggleGroupItem } from "../components/ui/toggle-group";
import { reserve } from "../content/reserve";
import { jpDate, ymd } from "../lib/dates";
import { cn } from "../lib/utils";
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
  i === 0 ? "text-err" : i === calendar.dayNames.length - 1 ? "text-ink" : "text-mute";

const mark: Record<Availability, string> = {
  ok: "after:content-ok after:text-10 after:text-ink on:after:text-paper",
  few: "after:content-few after:text-10 after:text-mute on:after:text-paper",
  x: "",
};

function WeekButton(props: { label: string; disabled: boolean; onClick: () => void }) {
  return (
    <TextButton
      type="button"
      className="font-jp text-11 tracking-14"
      disabled={props.disabled}
      onClick={props.onClick}
    >
      {props.label}
    </TextButton>
  );
}

function Calendar({ form }: { form: ReserveForm }) {
  const { today, weekStart, date } = form;
  if (!today || !weekStart) return null;
  const days = dayRange(weekStart);
  return (
    <div className="max-w-cal">
      <div className="mb-2 flex items-center justify-between font-en text-18">
        <WeekButton
          label={text.prev}
          disabled={!form.canGoBack}
          onClick={() => form.moveWeek(-1)}
        />
        <span>{rangeLabel(weekStart)}</span>
        <WeekButton
          label={text.next}
          disabled={!form.canGoForward}
          onClick={() => form.moveWeek(1)}
        />
      </div>
      <div className="mb-1 grid grid-cols-week gap-1" aria-hidden="true">
        {calendar.dayNames.map((day, i) => (
          <span key={day} className={cn("text-center text-11", dayNameColor(i))}>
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
        className="grid w-full grid-cols-week gap-1"
      >
        {days.map((day) => {
          const state = availability(day, today);
          return (
            <ToggleGroupItem
              key={ymd(day)}
              value={ymd(day)}
              disabled={state === "x"}
              aria-label={`${jpDate(day)} ${text.availability[state]}`}
              className={cn(
                "aspect-square h-auto flex-col gap-0 rounded-none border border-soft-line bg-white px-0 py-0 text-14 leading-none font-light text-ink hover:bg-white hover:text-ink disabled:bg-transparent disabled:text-off disabled:opacity-100 on:border-ink on:bg-ink on:text-paper",
                mark[state],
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
  const { date } = form;
  if (!date) return <p className="mb-3 text-12 text-mute">{text.pickDayFirst}</p>;
  return (
    <ToggleGroup
      type="single"
      spacing={2}
      aria-label={text.timeLegend}
      value={form.time ?? ""}
      onValueChange={(value) => value && form.setTime(value)}
      className="mt-4 grid w-full max-w-cal grid-cols-slots gap-2"
    >
      {slotsFor(date, form.totals.minutes).map((slot) => (
        <ToggleGroupItem
          key={slot.time}
          value={slot.time}
          disabled={!slot.open}
          className="h-auto rounded-none border border-soft-line bg-white py-2.25 text-13 font-light text-ink hover:bg-white hover:text-ink disabled:bg-transparent disabled:text-off disabled:line-through disabled:opacity-100 on:border-ink on:bg-ink on:text-paper"
        >
          {slot.time}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}

export function DatePane({ form }: { form: ReserveForm }) {
  const { date, time } = form;
  const choice = date
    ? `${jpDate(date)}　${time ? `${time}${text.from}` : text.pickTime}`
    : text.nothingPicked;
  return (
    <section>
      <ReserveFieldset legend={text.legend} hint={text.hint}>
        <Calendar form={form} />
      </ReserveFieldset>
      <ReserveFieldset legend={text.timeLegend}>
        <Slots form={form} />
        <div className="mt-3.5 text-12.5 text-mute" aria-live="polite">
          {text.picked}
          <b className="ml-2 font-normal text-ink">{choice}</b>
        </div>
      </ReserveFieldset>
      <StepNav
        back={{ label: reserve.back, onClick: () => form.go(STEP.stylist) }}
        next={{
          label: text.nextStep,
          disabled: !(date && time),
          onClick: () => form.go(STEP.contact),
        }}
      />
    </section>
  );
}
