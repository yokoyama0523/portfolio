import { cx } from "~/samples/shared/cx";
import { jpDate, ymd } from "~/samples/shared/dates";
import { reserve } from "../content/reserve";
import { availability, calendar, dayRange, rangeLabel, slotsFor } from "./calendar";
import { fieldset, ghost, hint, legend, nav, primary, uaButton } from "./ui";
import { type ReserveForm, STEP } from "./useReserveForm";

const text = reserve.date;
const headClass = (i: number) =>
  cx(
    "text-center text-11",
    i === 0 ? "text-err" : i === calendar.dayNames.length - 1 ? "text-ink" : "text-mute",
  );
const mark = {
  ok: "after:content-ok after:text-10 after:text-ink",
  few: "after:content-few after:text-10 after:text-mute",
  x: "",
};
const picked = "border border-ink bg-ink text-paper";
const box = "border border-soft-line bg-white";
const headButton = `${uaButton} font-jp text-11 tracking-14 text-mute`;

function Calendar({ form }: { form: ReserveForm }) {
  const { today, weekStart, date } = form;
  if (!today || !weekStart) return null;
  return (
    <>
      <div className="mb-2 flex max-w-cal items-center justify-between font-en text-18">
        <button
          type="button"
          className={headButton}
          disabled={!form.canGoBack}
          onClick={() => form.moveWeek(-1)}
        >
          {text.prev}
        </button>
        <span>{rangeLabel(weekStart)}</span>
        <button
          type="button"
          className={headButton}
          disabled={!form.canGoForward}
          onClick={() => form.moveWeek(1)}
        >
          {text.next}
        </button>
      </div>
      <div className="grid max-w-cal grid-cols-week gap-1">
        {calendar.dayNames.map((day, i) => (
          <div key={day} className={headClass(i)}>
            {day}
          </div>
        ))}
        {dayRange(weekStart).map((day) => {
          const state = availability(day, today);
          const on = date && ymd(date) === ymd(day);
          return (
            <button
              key={ymd(day)}
              type="button"
              disabled={state === "x"}
              className={cx(
                uaButton,
                "flex aspect-square flex-col items-center justify-center text-14 leading-none",
                on ? picked : box,
                "disabled:cursor-not-allowed disabled:bg-transparent disabled:text-off",
                mark[state],
              )}
              onClick={() => form.pickDate(day)}
            >
              {day.getDate()}
            </button>
          );
        })}
      </div>
    </>
  );
}

function Slots({ form }: { form: ReserveForm }) {
  const { date } = form;
  if (!date) return <p className={hint}>{text.pickDayFirst}</p>;
  return (
    <>
      {slotsFor(date, form.totals.minutes).map((slot) => (
        <button
          key={slot.time}
          type="button"
          disabled={!slot.open}
          className={cx(
            "cursor-pointer py-2.25 text-13",
            form.time === slot.time ? picked : box,
            "disabled:bg-transparent disabled:text-off disabled:line-through",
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
  const { date, time } = form;
  const choice = date
    ? `${jpDate(date)}　${time ? `${time}${text.from}` : text.pickTime}`
    : text.nothingPicked;
  return (
    <section>
      <fieldset className={fieldset}>
        <legend className={legend}>{text.legend}</legend>
        <p className={hint}>{text.hint}</p>
        <Calendar form={form} />
      </fieldset>
      <fieldset className={fieldset}>
        <legend className={legend}>{text.timeLegend}</legend>
        <div className="mt-4 grid max-w-cal grid-cols-slots gap-2">
          <Slots form={form} />
        </div>
        <div className="mt-3.5 text-12.5 text-mute">
          {text.picked}
          <b className="ml-2 font-normal text-ink">{choice}</b>
        </div>
      </fieldset>
      <div className={nav}>
        <button type="button" className={ghost} onClick={() => form.go(STEP.stylist)}>
          {reserve.back}
        </button>
        <button
          type="button"
          className={primary}
          disabled={!(date && time)}
          onClick={() => form.go(STEP.contact)}
        >
          {text.nextStep}
        </button>
      </div>
    </section>
  );
}
