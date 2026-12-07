export const dayNames = "日月火水木金土";

const SUNDAY = 0;
const SATURDAY = 6;
const DAY_MS = 24 * 60 * 60 * 1000;

export const addDays = (date: Date, days: number) => {
  const next = new Date(date);
  next.setDate(date.getDate() + days);
  return next;
};

export const startOfToday = () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
};

export const startOfDay = (date: Date) => {
  const day = new Date(date);
  day.setHours(0, 0, 0, 0);
  return day;
};

export const isWeekend = (date: Date) => date.getDay() === SUNDAY || date.getDay() === SATURDAY;

export const addBusinessDays = (date: Date, days: number) => {
  const step = days < 0 ? -1 : 1;
  let left = Math.abs(days);
  let day = startOfDay(date);
  while (left > 0) {
    day = addDays(day, step);
    if (!isWeekend(day)) left -= 1;
  }
  return day;
};

export const businessDaysBetween = (from: Date, to: Date) => {
  const start = startOfDay(from);
  const end = startOfDay(to);
  const step = end < start ? -1 : 1;
  let count = 0;
  for (let day = start; day.getTime() !== end.getTime(); day = addDays(day, step)) {
    if (!isWeekend(addDays(day, step))) count += step;
  }
  return count;
};

export const daysBetween = (from: Date, to: Date) =>
  Math.round((startOfDay(to).getTime() - startOfDay(from).getTime()) / DAY_MS);

export const ymd = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

export const fromYmd = (value: string) => {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
};

export const atTime = (date: Date, time: string) => {
  const [hour, minute] = time.split(":").map(Number);
  const moment = new Date(date);
  moment.setHours(hour, minute, 0, 0);
  return moment;
};

export const monthKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;

export const monthDay = (date: Date) => `${date.getMonth() + 1}月${date.getDate()}日`;

export const jpDate = (date: Date) => `${monthDay(date)}（${dayNames[date.getDay()]}）`;

export const shortDate = (date: Date) => `${date.getMonth() + 1}/${date.getDate()}`;

export const shortDateWithDay = (date: Date) => `${shortDate(date)}（${dayNames[date.getDay()]}）`;

export const clock = (date: Date) =>
  `${date.getHours()}:${String(date.getMinutes()).padStart(2, "0")}`;

export const dateTime = (iso: string) => {
  const date = new Date(iso);
  return `${shortDateWithDay(date)} ${clock(date)}`;
};

export const fullDate = (date: Date) =>
  `${date.getFullYear()}年${monthDay(date)}（${dayNames[date.getDay()]}）`;

export const dayAt = (date: string, time: string) => `${jpDate(fromYmd(date))} ${time}`;

export const shortDayAt = (date: string, time: string) =>
  `${shortDateWithDay(fromYmd(date))} ${time}`;
