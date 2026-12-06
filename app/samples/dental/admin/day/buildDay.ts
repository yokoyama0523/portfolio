import { ymd } from "../../lib/dates";
import {
  isClosed,
  type Reservation,
  type Settings,
  slotTimes,
  toMinutes,
} from "../../store/clinic";

const segmentsOf = (times: string[], step: number) => {
  const segments: string[][] = [];
  times.forEach((time, i) => {
    if (i === 0 || toMinutes(time) !== toMinutes(times[i - 1]) + step) segments.push([]);
    segments[segments.length - 1].push(time);
  });
  return segments;
};

export function buildDay(date: Date, reservations: Reservation[], settings: Settings) {
  const day = ymd(date);
  const list = reservations
    .filter((r) => r.date === day)
    .sort((a, b) => toMinutes(a.time) - toMinutes(b.time));
  const active = list.filter((r) => r.status !== "cancelled");
  const times = slotTimes(date, settings);
  const step = settings.slotMinutes;
  const chairs = Array.from({ length: settings.chairs }, (_, i) => i + 1);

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

  return {
    day,
    closed: isClosed(date, settings),
    times,
    step,
    chairs,
    segments: segmentsOf(times, step),
    isFree: (time: string, chair: number) => !covered.has(`${time}-${chair}`),
    slotOf,
    placed,
    outside: active.filter((r) => !placed.includes(r)),
    cancelled: list.filter((r) => r.status === "cancelled"),
    kpis: {
      total: active.length,
      first: active.filter((r) => r.kind === "初診").length,
      arrived: list.filter((r) => r.status === "arrived").length,
      cancelled: list.filter((r) => r.status === "cancelled").length,
      free: times.reduce(
        (sum, time) => sum + chairs.filter((chair) => !covered.has(`${time}-${chair}`)).length,
        0,
      ),
    },
  };
}

export type Day = ReturnType<typeof buildDay>;
