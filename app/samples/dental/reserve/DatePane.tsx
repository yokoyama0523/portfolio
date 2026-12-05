import { cx } from "~/samples/shared/cx";
import { jpDate, ymd } from "~/samples/shared/dates";
import { useHours } from "../admin/hours";
import { Sentences } from "../components/Sentences";
import { btn } from "../components/ui";
import { reserve } from "../content/reserve";
import {
  type Availability,
  availability,
  calendar,
  dayRange,
  rangeLabel,
  slotsFor,
} from "./calendar";
import { fieldset, hint, hintText, legend, nav, navButton } from "./ui";
import { type ReserveForm, STEP } from "./useReserveForm";

const text = reserve.date;
const weekButton =
  "cursor-pointer rounded-pill border border-line bg-paper px-4 py-2 font-got text-13 leading-snug font-normal tracking-normal whitespace-nowrap text-ink disabled:cursor-default disabled:opacity-35";
const dayNameColor = (i: number) =>
  i === 0 ? "text-sun" : i === calendar.dayNames.length - 1 ? "text-sat" : "text-ink-2";
const dayButton =
  "flex aspect-square flex-col items-center justify-center gap-0.5 rounded-box border px-1.5 py-px font-got text-15 leading-none font-medium tracking-normal tabular-nums after:text-11 after:leading-none max-sm:text-14";
const dayMark: Record<Availability, string> = {
  ok: "after:content-open",
  few: "after:content-few",
  x: "after:content-closed",
};
const dayColor = (state: Availability, picked: boolean) =>
  picked
    ? "border-ink bg-ink text-white after:text-white"
    : state === "x"
      ? "border-line bg-mist text-ink-2 after:text-ink-2"
      : "border-line bg-paper text-ink after:text-sky";
const slotButton =
  "min-h-11 rounded-pill border px-1.5 py-px font-got text-14 leading-none font-medium tracking-normal tabular-nums";
const slotColor = (open: boolean, picked: boolean) =>
  picked
    ? "border-ink bg-ink text-white"
    : open
      ? "border-line bg-paper text-ink"
      : "border-line bg-paper text-ink-2";

function Calendar({ form }: { form: ReserveForm }) {
  const { today, weekStart, date, clinic, minutes } = form;
  if (!today || !weekStart || !clinic) return null;
  return (
    <>
      <div className="mb-3.5 flex items-center justify-between gap-3 font-min text-16 leading-normal font-semibold tracking-8 max-sm:flex-wrap">
        <button
          type="button"
          className={weekButton}
          disabled={!form.canGoBack}
          onClick={() => form.moveWeek(-1)}
        >
          {text.prev}
        </button>
        <span className="max-sm:-order-1 max-sm:w-full">{rangeLabel(weekStart)}</span>
        <button
          type="button"
          className={weekButton}
          disabled={!form.canGoForward}
          onClick={() => form.moveWeek(1)}
        >
          {text.next}
        </button>
      </div>
      <div className="grid grid-cols-week gap-1.5 max-sm:gap-1">
        {calendar.dayNames.map((day, i) => (
          <div key={day} className={`pb-1 text-center text-12 ${dayNameColor(i)}`}>
            {day}
          </div>
        ))}
        {dayRange(weekStart).map((day) => {
          const state = availability(day, today, clinic, minutes);
          const picked = Boolean(date && ymd(date) === ymd(day));
          return (
            <button
              key={ymd(day)}
              type="button"
              disabled={state === "x"}
              className={cx(
                dayButton,
                dayColor(state, picked),
                dayMark[state],
                state === "x" ? "cursor-default opacity-60" : "cursor-pointer",
              )}
              onClick={() => form.pickDate(day)}
            >
              <span>{day.getDate()}</span>
            </button>
          );
        })}
      </div>
    </>
  );
}

function Slots({ form }: { form: ReserveForm }) {
  const { date, clinic, minutes } = form;
  if (!date || !clinic) return <p className={`${hintText} col-span-full`}>{text.pickDayFirst}</p>;
  return (
    <>
      {slotsFor(date, clinic, minutes).map((slot) => (
        <button
          key={slot.time}
          type="button"
          disabled={!slot.open}
          className={cx(
            slotButton,
            slotColor(slot.open, form.time === slot.time),
            slot.open ? "cursor-pointer" : "cursor-default line-through opacity-40",
          )}
          onClick={() => form.setTime(slot.time)}
        >
          {slot.time}
        </button>
      ))}
    </>
  );
}

export function DatePane({ form }: { form: ReserveForm }) {
  const { closedText } = useHours();
  const { date, time } = form;
  const picked = date ? `${jpDate(date)}　${time ?? text.pickTime}` : text.nothingPicked;
  return (
    <section>
      <fieldset className={fieldset}>
        <legend className={legend}>{text.legend}</legend>
        <p className={hint}>
          <Sentences text={text.hint + text.closedHint(closedText)} />
        </p>
        <Calendar form={form} />
      </fieldset>
      <fieldset className={fieldset}>
        <legend className={legend}>{text.timeLegend}</legend>
        <div className="grid grid-cols-slots gap-2">
          <Slots form={form} />
        </div>
        <div className="mt-5 rounded-box bg-mist px-5 py-4 text-13 leading-relaxed text-ink-2">
          {text.picked}
          <b className="mt-1 block font-min text-18 leading-normal font-semibold tracking-8 text-ink">
            {picked}
          </b>
        </div>
      </fieldset>
      <div className={nav}>
        <button
          type="button"
          className={`${btn({ line: true })} ${navButton}`}
          onClick={() => form.go(STEP.menu)}
        >
          {reserve.back}
        </button>
        <button
          type="button"
          className={`${btn()} ${navButton}`}
          disabled={!(date && time)}
          onClick={() => form.go(STEP.contact)}
        >
          {text.nextStep}
        </button>
      </div>
    </section>
  );
}
