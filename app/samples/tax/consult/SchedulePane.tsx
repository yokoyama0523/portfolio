import { TextButton } from "../components/TextButton";
import { ToggleGroup, ToggleGroupItem } from "../components/ui/toggle-group";
import { consult } from "../content/consult";
import { addDays, jpDate, monthDay, shortDate, ymd } from "../lib/dates";
import { calendar, openSlots, vacancy, weekdaysFrom } from "./booking";
import { ChoiceCards } from "./ChoiceCards";
import { ConsultFieldset } from "./ConsultFieldset";
import { StepNav } from "./StepNav";
import { type ConsultForm, STEP } from "./useConsultForm";

const text = consult.schedule;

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
    <TextButton type="button" className="text-12" disabled={disabled} onClick={onClick}>
      {label}
    </TextButton>
  );
}

function Calendar({ form }: { form: ConsultForm }) {
  const { today, weekStart, date } = form;
  if (!today || !weekStart) return null;
  const days = weekdaysFrom(weekStart);
  return (
    <div className="max-w-cal">
      <div className="mb-2 flex items-center justify-between font-jp text-16">
        <WeekButton
          label={text.prevWeek}
          disabled={!form.canGoBack}
          onClick={() => form.moveWeek(-1)}
        />
        <span>
          {monthDay(weekStart)} 〜 {monthDay(addDays(weekStart, calendar.lastShownOffset))}
        </span>
        <WeekButton
          label={text.nextWeek}
          disabled={!form.canGoForward}
          onClick={() => form.moveWeek(1)}
        />
      </div>
      <div className="mb-1.5 grid grid-cols-five gap-1.5" aria-hidden="true">
        {calendar.weekdays.map((day) => (
          <span key={day} className="text-center text-11 text-mute">
            {day}
          </span>
        ))}
      </div>
      <ToggleGroup
        type="single"
        spacing={1}
        aria-label={text.dateLegend}
        value={date ? ymd(date) : ""}
        onValueChange={(value) => {
          const picked = days.find((day) => ymd(day) === value);
          if (picked) form.pickDate(picked);
        }}
        className="grid w-full grid-cols-five gap-1.5"
      >
        {days.map((day) => {
          const open = vacancy(day, today);
          return (
            <ToggleGroupItem
              key={ymd(day)}
              value={ymd(day)}
              disabled={!open}
              aria-label={`${jpDate(day)} ${text.vacancy(open)}`}
              className="group h-auto flex-col gap-0.5 rounded-none border border-line bg-white px-1 py-3 text-14 leading-figure font-normal text-ink hover:bg-white hover:text-ink disabled:bg-transparent disabled:text-off disabled:opacity-100 on:border-blue on:bg-blue on:text-white"
            >
              <span>{shortDate(day)}</span>
              <small className="text-10 text-mute group-on:text-on-blue-faint">
                {text.vacancy(open)}
              </small>
            </ToggleGroupItem>
          );
        })}
      </ToggleGroup>
    </div>
  );
}

function Slots({ form }: { form: ConsultForm }) {
  const { date, today } = form;
  if (!date || !today) return <p className="mb-3 text-12.5 text-mute">{text.pickDayFirst}</p>;
  const open = openSlots(date, today);
  return (
    <ToggleGroup
      type="single"
      spacing={2}
      aria-label={text.timeLegend}
      value={form.time ?? ""}
      onValueChange={(value) => value && form.setTime(value)}
      className="mt-3.5 grid w-full max-w-cal grid-cols-slots gap-2"
    >
      {calendar.slots.map((slot, i) => (
        <ToggleGroupItem
          key={slot}
          value={slot}
          disabled={!open.has(i)}
          className="h-auto rounded-none border border-line bg-white py-2.5 text-13 font-normal text-ink hover:bg-white hover:text-ink disabled:bg-transparent disabled:text-off disabled:line-through disabled:opacity-100 on:border-blue on:bg-blue on:text-white"
        >
          {slot}
          {text.from}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}

export function SchedulePane({ form }: { form: ConsultForm }) {
  const { date, time } = form;
  const pickedText = date
    ? `${jpDate(date)}　${time ? `${time}${text.from}` : text.pickTime}`
    : text.nothingPicked;
  return (
    <section>
      <ConsultFieldset legend={text.howLegend}>
        <ChoiceCards
          name="how"
          options={text.how}
          value={form.values.how}
          onChange={(value) => form.update("how", value)}
        />
      </ConsultFieldset>
      <ConsultFieldset legend={text.dateLegend} hint={text.dateHint}>
        <Calendar form={form} />
      </ConsultFieldset>
      <ConsultFieldset legend={text.timeLegend}>
        <Slots form={form} />
        <div className="mt-3 text-13 text-mute" aria-live="polite">
          {text.picked}
          <b className="ml-2 font-jp text-16 font-normal text-ink">{pickedText}</b>
        </div>
      </ConsultFieldset>
      <StepNav
        back={{ label: consult.back, onClick: () => form.go(STEP.topic) }}
        next={{
          label: text.next,
          disabled: !(date && time),
          onClick: () => form.go(STEP.contact),
        }}
      />
    </section>
  );
}
