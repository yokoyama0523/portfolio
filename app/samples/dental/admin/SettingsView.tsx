import { useState } from "react";
import { cx } from "~/samples/shared/cx";
import { jpDate } from "~/samples/shared/dates";
import { Lines } from "~/samples/shared/Lines";
import { adminPage } from "../content/admin";
import { DateInput } from "./DateInput";
import { DAY_NAMES, WEEK_ORDER } from "./hours";
import {
  clinicActions,
  defaultSettings,
  type Part,
  type Session,
  type Settings,
  toMinutes,
  toTime,
} from "./store";
import {
  btn,
  choiceName,
  ghost,
  inputBase,
  lead,
  padded,
  panelTitle,
  row,
  select,
  statusText,
  toolbar,
  warn,
} from "./ui";

const text = adminPage.settings;
const PARTS: Part[] = ["am", "pm"];

const timeOptions = (from: number, to: number) => {
  const list: string[] = [];
  for (let t = from; t <= to; t += 30) list.push(toTime(t));
  return list;
};

const TIMES = timeOptions(7 * 60, 22 * 60);
const SLOTS = [15, 30, 60];
const CHAIRS = [1, 2, 3, 4, 5];

const cell = "py-2 pr-5 text-left whitespace-nowrap";
const option = "inline-flex flex-col items-start gap-1";

const parse = (date: string) => {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(y, m - 1, d);
};

const problems = (settings: Settings) =>
  WEEK_ORDER.flatMap((day) => {
    const { am, pm } = settings.week[day];
    const name = DAY_NAMES[day];
    const list = PARTS.filter((part) => {
      const s = settings.week[day][part];
      return s.open && toMinutes(s.end) <= toMinutes(s.start);
    }).map((part) => text.orderError(name, text[part]));
    if (am.open && pm.open && toMinutes(pm.start) < toMinutes(am.end))
      list.push(text.overlapError(name));
    return list;
  });

function SessionFields({
  day,
  part,
  session,
  onChange,
}: {
  day: number;
  part: Part;
  session: Session;
  onChange: (session: Session) => void;
}) {
  const name = DAY_NAMES[day];
  return (
    <div className="flex items-center gap-2">
      <input
        type="checkbox"
        className={`${inputBase} mr-1 size-4.5 min-h-0 accent-ink`}
        aria-label={text.openLabel(name, text[part])}
        checked={session.open}
        onChange={() => onChange({ ...session, open: !session.open })}
      />
      <select
        className={select}
        aria-label={text.start(name, text[part])}
        value={session.start}
        disabled={!session.open}
        onChange={(e) => onChange({ ...session, start: e.target.value })}
      >
        {TIMES.map((t) => (
          <option key={t}>{t}</option>
        ))}
      </select>
      <span className="text-ink-2" aria-hidden="true">
        {text.to}
      </span>
      <select
        className={select}
        aria-label={text.end(name, text[part])}
        value={session.end}
        disabled={!session.open}
        onChange={(e) => onChange({ ...session, end: e.target.value })}
      >
        {TIMES.map((t) => (
          <option key={t}>{t}</option>
        ))}
      </select>
    </div>
  );
}

export function SettingsView({ settings }: { settings: Settings }) {
  const [draft, setDraft] = useState(settings);
  const [holiday, setHoliday] = useState("");
  const [message, setMessage] = useState("");
  const errors = problems(draft);

  const set = (patch: Partial<Settings>) => {
    setDraft((current) => ({ ...current, ...patch }));
    setMessage("");
  };

  const setSession = (day: number, part: Part, session: Session) =>
    set({
      week: draft.week.map((value, i) => (i === day ? { ...value, [part]: session } : value)),
    });

  const addHoliday = () => {
    if (!holiday || draft.holidays.includes(holiday)) return;
    set({ holidays: [...draft.holidays, holiday].sort() });
    setHoliday("");
  };

  const save = () => {
    if (errors.length > 0) return;
    clinicActions.saveSettings(draft);
    setMessage(text.saved);
  };

  const reset = () => {
    if (!window.confirm(text.resetConfirm)) return;
    clinicActions.reset();
    setDraft(defaultSettings);
    setMessage("");
  };

  return (
    <>
      <div className={toolbar}>
        {errors.length > 0 ? (
          <ul className={warn} role="alert">
            {errors.map((error) => (
              <li key={error}>{error}</li>
            ))}
          </ul>
        ) : (
          <span className={statusText} role="status">
            {message}
          </span>
        )}
        <button
          type="button"
          className={`${btn()} ml-auto`}
          disabled={errors.length > 0}
          onClick={save}
        >
          {text.save}
        </button>
      </div>
      <section className={padded}>
        <h2 className={panelTitle}>{text.weekTitle}</h2>
        <p className={lead}>
          <Lines lines={text.weekLead} />
        </p>
        <div className="overflow-x-auto">
          <table className="min-w-week-table border-collapse max-md:block max-md:min-w-0">
            <thead className="max-md:hidden">
              <tr>
                {([text.day, text.am, text.pm] as const).map((label) => (
                  <th key={label} scope="col" className={`${cell} text-12 font-medium text-ink-2`}>
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="max-md:block">
              {WEEK_ORDER.map((day) => (
                <tr
                  key={day}
                  className="border-t border-t-line max-md:grid max-md:grid-cols-hours max-md:py-2"
                >
                  <th
                    scope="row"
                    className={cx(
                      cell,
                      "w-hours-day font-medium max-md:row-span-2 max-md:self-center max-md:p-0",
                      day === 0 && "text-sun",
                      day === 6 && "text-sat",
                    )}
                  >
                    {DAY_NAMES[day]}
                  </th>
                  {PARTS.map((part) => (
                    <td
                      key={part}
                      className={`${cell} max-md:flex max-md:items-center max-md:gap-2.5 max-md:py-1 max-md:pr-0`}
                    >
                      <span className="hidden w-hours-label text-12 text-ink-2 max-md:block">
                        {text[part]}
                      </span>
                      <SessionFields
                        day={day}
                        part={part}
                        session={draft.week[day][part]}
                        onChange={(session) => setSession(day, part, session)}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className={padded}>
        <h2 className={panelTitle}>{text.slotTitle}</h2>
        <div className="grid grid-cols-fields gap-x-6 gap-y-4">
          <label className={option} htmlFor="s-slot">
            <span className={choiceName}>{text.slotMinutes}</span>
            <select
              className={`${select} min-w-option`}
              id="s-slot"
              value={draft.slotMinutes}
              onChange={(e) => set({ slotMinutes: Number(e.target.value) })}
            >
              {SLOTS.map((n) => (
                <option key={n} value={n}>
                  {adminPage.minutes(n)}
                </option>
              ))}
            </select>
          </label>
          <label className={option} htmlFor="s-chairs">
            <span className={choiceName}>{text.chairs}</span>
            <select
              className={`${select} min-w-option`}
              id="s-chairs"
              value={draft.chairs}
              onChange={(e) => set({ chairs: Number(e.target.value) })}
            >
              {CHAIRS.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
          <label className={option} htmlFor="s-ahead">
            <span className={choiceName}>{text.lookahead}</span>
            <select
              className={`${select} min-w-option`}
              id="s-ahead"
              value={draft.lookaheadDays}
              onChange={(e) => set({ lookaheadDays: Number(e.target.value) })}
            >
              {text.lookaheadOptions.map((n) => (
                <option key={n} value={n}>
                  {text.days(n)}
                </option>
              ))}
            </select>
          </label>
        </div>
      </section>
      <section className={padded}>
        <h2 className={panelTitle}>{text.holidaysTitle}</h2>
        <div className={row}>
          <DateInput label={text.holidaysTitle} hideLabel value={holiday} onChange={setHoliday} />
          <button type="button" className={btn({ line: true })} onClick={addHoliday}>
            {text.holidayAdd}
          </button>
        </div>
        <ul className="mt-3 max-w-95">
          {draft.holidays.map((date) => (
            <li
              key={date}
              className="flex items-center justify-between border-b border-b-line py-1.5"
            >
              {jpDate(parse(date))}
              <button
                type="button"
                className={ghost()}
                onClick={() => set({ holidays: draft.holidays.filter((d) => d !== date) })}
              >
                {text.holidayRemove}
              </button>
            </li>
          ))}
        </ul>
      </section>
      <section className={padded}>
        <h2 className={panelTitle}>{text.resetTitle}</h2>
        <p className={lead}>{text.resetLead}</p>
        <button type="button" className={btn({ line: true })} onClick={reset}>
          {text.reset}
        </button>
      </section>
    </>
  );
}
