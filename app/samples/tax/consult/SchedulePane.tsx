import { cx } from "~/samples/shared/cx";
import { addDays, jpDate, monthDay, shortDate, ymd } from "~/samples/shared/dates";
import { Choice } from "~/samples/shared/form/Choice";
import { consult } from "../content/consult";
import { calendar, openSlots, vacancy, weekdaysFrom } from "./booking";
import {
  fieldset,
  ghostButton,
  hidden,
  hint,
  legend,
  nav,
  option,
  options,
  picked,
  plainButton,
  primary,
} from "./ui";
import { type ConsultForm, STEP } from "./useConsultForm";

const text = consult.schedule;

const cell = "cursor-pointer border";
const free = "border-line bg-white disabled:bg-transparent disabled:text-off";

function Calendar({ form }: { form: ConsultForm }) {
  const { today, weekStart, date } = form;
  if (!today || !weekStart) return null;
  return (
    <>
      <div className="mb-2 flex max-w-cal items-center justify-between font-jp text-16">
        <button
          type="button"
          className={`${plainButton} text-12 text-mute`}
          disabled={!form.canGoBack}
          onClick={() => form.moveWeek(-1)}
        >
          {text.prevWeek}
        </button>
        <span>
          {monthDay(weekStart)} 〜 {monthDay(addDays(weekStart, calendar.lastShownOffset))}
        </span>
        <button
          type="button"
          className={`${plainButton} text-12 text-mute`}
          disabled={!form.canGoForward}
          onClick={() => form.moveWeek(1)}
        >
          {text.nextWeek}
        </button>
      </div>
      <div className="grid max-w-cal grid-cols-five gap-1.5">
        {calendar.weekdays.map((day) => (
          <div key={day} className="text-center text-11 text-mute">
            {day}
          </div>
        ))}
        {weekdaysFrom(weekStart).map((day) => {
          const open = vacancy(day, today);
          const on = Boolean(date && ymd(date) === ymd(day));
          return (
            <button
              key={ymd(day)}
              type="button"
              disabled={!open}
              className={cx(
                cell,
                "flex flex-col items-center gap-0.5 py-3 text-14 leading-figure disabled:cursor-not-allowed",
                on ? picked : free,
              )}
              onClick={() => form.pickDate(day)}
            >
              <span>{shortDate(day)}</span>
              <small className={cx("text-10", on ? "text-on-blue-faint" : "text-mute")}>
                {text.vacancy(open)}
              </small>
            </button>
          );
        })}
      </div>
    </>
  );
}

function Slots({ form }: { form: ConsultForm }) {
  const { date, today } = form;
  if (!date || !today) return <p className={hint}>{text.pickDayFirst}</p>;
  const open = openSlots(date, today);
  return (
    <>
      {calendar.slots.map((slot, i) => (
        <button
          key={slot}
          type="button"
          disabled={!open.has(i)}
          className={cx(
            cell,
            "py-2.5 text-13",
            form.time === slot ? picked : `${free} disabled:line-through`,
          )}
          onClick={() => form.setTime(slot)}
        >
          {slot}
          {text.from}
        </button>
      ))}
    </>
  );
}

export function SchedulePane({ form }: { form: ConsultForm }) {
  const { date, time } = form;
  const pickedText = date
    ? `${jpDate(date)}　${time ? `${time}${text.from}` : text.pickTime}`
    : text.nothingPicked;
  return (
    <section>
      <fieldset className={fieldset}>
        <legend className={legend}>{text.howLegend}</legend>
        <div className={options}>
          {text.how.map((item) => (
            <Choice
              key={item.value}
              type="radio"
              name="how"
              value={item.value}
              checked={form.values.how === item.value}
              onChange={() => form.update("how", item.value)}
              className={option}
              inputClassName={hidden}
            >
              <b className="block text-14 font-bold">{item.title}</b>
              <small className="text-12 text-mute">{item.note}</small>
            </Choice>
          ))}
        </div>
      </fieldset>
      <fieldset className={fieldset}>
        <legend className={legend}>{text.dateLegend}</legend>
        <p className={hint}>{text.dateHint}</p>
        <Calendar form={form} />
      </fieldset>
      <fieldset className={fieldset}>
        <legend className={legend}>{text.timeLegend}</legend>
        <div className="mt-3.5 grid max-w-cal grid-cols-slots gap-2">
          <Slots form={form} />
        </div>
        <div className="mt-3 text-13 text-mute">
          {text.picked}
          <b className="ml-2 font-jp text-16 font-normal text-ink">{pickedText}</b>
        </div>
      </fieldset>
      <div className={nav}>
        <button type="button" className={ghostButton} onClick={() => form.go(STEP.topic)}>
          {consult.back}
        </button>
        <button
          type="button"
          className={primary}
          disabled={!(date && time)}
          onClick={() => form.go(STEP.contact)}
        >
          {text.next}
        </button>
      </div>
    </section>
  );
}
