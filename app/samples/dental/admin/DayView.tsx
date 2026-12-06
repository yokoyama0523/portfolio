import { adminPage } from "../content/admin";
import { cx } from "../lib/cx";
import { addDays, jpDate, startOfToday, ymd } from "../lib/dates";
import { isClosed, type Reservation, type Settings, slotTimes, toMinutes, toTime } from "./store";
import { alertPanel, btn, ghost, lead, padded, panel, panelTitle, tag, toolbar } from "./ui";

const text = adminPage.day;
const line = "flex min-w-0 shrink-0 items-center gap-1.5 whitespace-nowrap";
const gridLines = "border-t border-l border-t-line border-l-line";
const listItem = "not-first:border-t not-first:border-t-line";
const listButton = "flex w-full cursor-pointer gap-3.5 py-2 text-left text-13 text-ink-2";

export type Slot = { date: string; time: string; chair: number };

type Props = {
  date: Date;
  reservations: Reservation[];
  settings: Settings;
  onDate: (date: Date) => void;
  onOpen: (id: string) => void;
  onNew: (slot: Slot) => void;
};

const columns = [
  "grid-cols-day-1",
  "grid-cols-day-2",
  "grid-cols-day-3",
  "grid-cols-day-4",
  "grid-cols-day-5",
];

const buildSegments = (times: string[], step: number) => {
  const segments: string[][] = [];
  times.forEach((time, i) => {
    if (i === 0 || toMinutes(time) !== toMinutes(times[i - 1]) + step) segments.push([]);
    segments[segments.length - 1].push(time);
  });
  return segments;
};

const cell = (row: number, column: number, span = 1) =>
  `row-start-${row} row-span-${span} col-start-${column}`;

function Kpis({ list, free }: { list: Reservation[]; free: number }) {
  const active = list.filter((r) => r.status !== "cancelled");
  const items = [
    { label: text.kpis.total, value: active.length },
    { label: text.kpis.first, value: active.filter((r) => r.kind === "初診").length },
    { label: text.kpis.arrived, value: list.filter((r) => r.status === "arrived").length },
    { label: text.kpis.cancelled, value: list.filter((r) => r.status === "cancelled").length },
    { label: text.kpis.free, value: free },
  ];
  return (
    <dl className="mt-4 grid grid-cols-5 gap-3 max-md:grid-cols-6 max-md:gap-2">
      {items.map((item, i) => (
        <div
          key={item.label}
          className={cx(
            "rounded-box border border-line bg-paper px-4 py-3 max-md:px-3 max-md:py-2",
            i < 3 ? "max-md:col-span-2" : "max-md:col-span-3",
          )}
        >
          <dt className="text-12 text-ink-2">{item.label}</dt>
          <dd className="font-min text-26 leading-tight font-semibold tabular-nums max-md:text-22">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Appointment({ r, onOpen }: { r: Reservation; onOpen: (id: string) => void }) {
  const end = toTime(toMinutes(r.time) + r.minutes);
  const arrived = r.status === "arrived";
  return (
    <button
      type="button"
      className={cx(
        "flex size-full cursor-pointer flex-col justify-start gap-0.75 overflow-hidden rounded-sm border-l-3 px-2 py-1.25 text-left text-12 leading-normal",
        arrived
          ? "border-l-ink-2 bg-appt-done text-ink-2"
          : "border-l-ink bg-appt text-ink hover:bg-appt-hover",
      )}
      onClick={() => onOpen(r.id)}
    >
      <span className={line}>
        <span className="shrink-0 text-ink-2 tabular-nums">
          {r.time}〜{end}
        </span>
        <b className="overflow-hidden text-13 text-ellipsis">{r.name}</b>
      </span>
      <span className={line}>
        {r.kind === "初診" && <span className={tag(true)}>{r.kind}</span>}
        <span className={tag()}>{adminPage.source[r.source]}</span>
        {arrived && <span className={tag()}>{adminPage.status.arrived}</span>}
        <span className="min-w-0 overflow-hidden text-ellipsis text-ink-2">{r.menu}</span>
      </span>
    </button>
  );
}

export function DayView({ date, reservations, settings, onDate, onOpen, onNew }: Props) {
  const day = ymd(date);
  const list = reservations
    .filter((r) => r.date === day)
    .sort((a, b) => toMinutes(a.time) - toMinutes(b.time));
  const active = list.filter((r) => r.status !== "cancelled");
  const cancelled = list.filter((r) => r.status === "cancelled");
  const times = slotTimes(date, settings);
  const step = settings.slotMinutes;
  const segments = buildSegments(times, step);

  const covered = new Set<string>();
  for (const time of times) {
    const start = toMinutes(time);
    for (const r of active) {
      const own = toMinutes(r.time);
      if (own < start + step && start < own + r.minutes) covered.add(`${time}-${r.chair}`);
    }
  }
  const slotOf = (time: string) =>
    times.find(
      (slot) => toMinutes(slot) <= toMinutes(time) && toMinutes(time) < toMinutes(slot) + step,
    );
  const placed = active.filter((r) => slotOf(r.time) !== undefined && r.chair <= settings.chairs);
  const outside = active.filter((r) => !placed.includes(r));
  const chairs = Array.from({ length: settings.chairs }, (_, i) => i + 1);
  const free = times.reduce(
    (sum, time) => sum + chairs.filter((chair) => !covered.has(`${time}-${chair}`)).length,
    0,
  );
  const grid = cx("grid", columns[settings.chairs - 1] ?? columns[2]);

  return (
    <>
      <div className={toolbar}>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" className={ghost()} onClick={() => onDate(addDays(date, -1))}>
            {text.prev}
          </button>
          <h2 className="min-w-day-title text-center font-min text-20 leading-normal font-semibold tracking-8 max-md:-order-1 max-md:w-full max-md:min-w-0 max-md:text-left max-md:text-18">
            {jpDate(date)}
          </h2>
          <button type="button" className={ghost()} onClick={() => onDate(addDays(date, 1))}>
            {text.next}
          </button>
          <button type="button" className={ghost()} onClick={() => onDate(startOfToday())}>
            {text.today}
          </button>
        </div>
        <button
          type="button"
          className={btn()}
          onClick={() =>
            onNew({ date: day, time: times[0] ?? settings.week[date.getDay()].am.start, chair: 1 })
          }
        >
          {text.add}
        </button>
      </div>
      <Kpis list={list} free={free} />
      {isClosed(date, settings) ? (
        <p className={`${padded} text-ink-2`}>{text.closed}</p>
      ) : (
        <div className={`${panel} overflow-x-auto`}>
          <div className="min-w-160">
            <div className={cx(grid, "border-b border-b-line")}>
              {chairs.map((chair) => (
                <div
                  key={chair}
                  className={cx(
                    "border-l border-l-line p-2 text-center text-13 font-medium",
                    cell(1, chair + 1),
                  )}
                >
                  {adminPage.chair(chair)}
                </div>
              ))}
            </div>
            {segments.map((segment, s) => (
              <div key={segment[0]}>
                {s > 0 && <div className="hatch h-4.5" />}
                <div className={cx(grid, "auto-rows-slot")}>
                  {segment.map((time, i) => (
                    <div
                      key={time}
                      className={cx(
                        "flex items-center justify-end border-t border-t-line pr-2.5 text-right text-12 text-ink-2 tabular-nums",
                        cell(i + 1, 1),
                      )}
                    >
                      {time}
                    </div>
                  ))}
                  {segment.flatMap((time, i) =>
                    chairs
                      .filter((chair) => !covered.has(`${time}-${chair}`))
                      .map((chair) => (
                        <button
                          type="button"
                          key={`${time}-${chair}`}
                          className={cx(
                            gridLines,
                            "cursor-pointer bg-transparent text-ink hover:bg-cell hover:after:text-18 hover:after:text-ink-2 hover:after:content-plus",
                            cell(i + 1, chair + 1),
                          )}
                          aria-label={text.emptyCell(time, chair)}
                          onClick={() => onNew({ date: day, time, chair })}
                        />
                      )),
                  )}
                  {placed
                    .filter((r) => segment.includes(slotOf(r.time) ?? ""))
                    .map((r) => {
                      const row = segment.indexOf(slotOf(r.time) ?? "");
                      const span = Math.min(
                        Math.max(1, Math.ceil(r.minutes / step)),
                        segment.length - row,
                      );
                      return (
                        <div
                          key={r.id}
                          className={cx(
                            gridLines,
                            "relative z-1 min-w-0 p-0.75",
                            cell(row + 1, r.chair + 1, span),
                          )}
                        >
                          <Appointment r={r} onOpen={onOpen} />
                        </div>
                      );
                    })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {outside.length > 0 && (
        <div className={alertPanel}>
          <h3 className={`${panelTitle} text-sun`}>{text.outsideTitle}</h3>
          <p className={lead}>{text.outsideLead}</p>
          <ul>
            {outside.map((r) => (
              <li key={r.id} className={listItem}>
                <button type="button" className={listButton} onClick={() => onOpen(r.id)}>
                  <span>{r.time}</span>
                  <b>{r.name}</b>
                  <span>{r.menu}</span>
                  <span>{adminPage.chair(r.chair)}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      {cancelled.length > 0 && (
        <div className={padded}>
          <h3 className={panelTitle}>{text.cancelledTitle}</h3>
          <ul>
            {cancelled.map((r) => (
              <li key={r.id} className={listItem}>
                <button type="button" className={listButton} onClick={() => onOpen(r.id)}>
                  <span>{r.time}</span>
                  <b>{r.name}</b>
                  <span>{r.menu}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
