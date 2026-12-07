import { staff } from "../content/staff";
import {
  addBusinessDays,
  addDays,
  businessDaysBetween,
  fromYmd,
  monthKey,
  startOfDay,
  ymd,
} from "../lib/dates";
import type { Client, Quote, Settings, Visit } from "./office";

export const openQuote = (quote: Quote) => quote.status === "new" || quote.status === "estimating";

export const replyDeadline = (quote: Quote, settings: Settings) =>
  addBusinessDays(new Date(quote.receivedAt), settings.replyDays);

export type Urgency = "overdue" | "today" | "soon" | "later" | "done";

export const urgencyOf = (quote: Quote, settings: Settings, today: Date) => {
  const deadline = replyDeadline(quote, settings);
  if (!openQuote(quote)) return { urgency: "done" as Urgency, deadline, left: 0 };
  const left = businessDaysBetween(today, deadline);
  const urgency: Urgency =
    left < 0 ? "overdue" : left === 0 ? "today" : left === 1 ? "soon" : "later";
  return { urgency, deadline, left };
};

export const byDeadline = (settings: Settings) => (a: Quote, b: Quote) =>
  replyDeadline(a, settings).getTime() - replyDeadline(b, settings).getTime();

export const byNewest = (a: { receivedAt: string }, b: { receivedAt: string }) =>
  b.receivedAt.localeCompare(a.receivedAt);

export const activeVisit = (visit: Visit) => visit.status === "new" || visit.status === "confirmed";

export const visitDayTaken = (visits: Visit[], date: string, ignore?: string) =>
  visits.some((visit) => visit.id !== ignore && visit.date === date && activeVisit(visit));

export type VisitSlot = { date: string; full: boolean };

export const visitSlots = (settings: Settings, visits: Visit[], today: Date, count: number) => {
  const slots: VisitSlot[] = [];
  const last = addDays(today, settings.visitLookahead);
  for (let day = addDays(today, 1); day <= last && slots.length < count; day = addDays(day, 1)) {
    if (!settings.visitWeekdays.includes(day.getDay())) continue;
    const date = ymd(day);
    slots.push({ date, full: visitDayTaken(visits, date) });
  }
  return slots;
};

export const upcomingVisits = (visits: Visit[], today: Date) =>
  visits
    .filter((visit) => activeVisit(visit) && fromYmd(visit.date) >= startOfDay(today))
    .sort((a, b) => a.date.localeCompare(b.date));

export const matches = (query: string, client: Client, extra: string[]) => {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  const haystack = [client.company, client.dept, client.name, client.email, client.tel, ...extra]
    .join(" ")
    .toLowerCase();
  return words.every((word) => haystack.includes(word));
};

export const quoteText = (quote: Quote) => [
  quote.id,
  ...quote.parts.map((part) => part.name),
  ...quote.drawings.map((drawing) => drawing.name),
];

export const visitText = (visit: Visit) => [visit.id, ...visit.interests];

const inMonth = (iso: string, key: string) => monthKey(new Date(iso)) === key;

export const monthKeys = (today: Date, months: number) =>
  Array.from({ length: months }, (_, i) => {
    const date = new Date(today.getFullYear(), today.getMonth() - (months - 1 - i), 1);
    return { key: monthKey(date), month: date.getMonth() + 1 };
  });

export const monthlyCounts = (quotes: Quote[], visits: Visit[], today: Date, months: number) =>
  monthKeys(today, months).map(({ key, month }) => ({
    key,
    month,
    quotes: quotes.filter((quote) => inMonth(quote.receivedAt, key)).length,
    visits: visits.filter((visit) => inMonth(visit.receivedAt, key)).length,
  }));

const average = (values: number[]) =>
  values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;

const WINDOW_DAYS = 90;

export const quoteStats = (quotes: Quote[], settings: Settings, today: Date) => {
  const thisMonth = monthKey(today);
  const lastMonth = monthKey(new Date(today.getFullYear(), today.getMonth() - 1, 1));
  const since = addDays(today, -WINDOW_DAYS);
  const recent = quotes.filter((quote) => new Date(quote.receivedAt) >= since);
  const replied = recent.filter((quote) => quote.reply);
  const decided = recent.filter((quote) => quote.status === "won" || quote.status === "lost");
  const won = decided.filter((quote) => quote.status === "won");
  const open = quotes.filter(openQuote);
  return {
    open: open.length,
    overdue: open.filter((quote) => urgencyOf(quote, settings, today).urgency === "overdue").length,
    unassigned: open.filter((quote) => !quote.owner).length,
    thisMonth: quotes.filter((quote) => inMonth(quote.receivedAt, thisMonth)).length,
    lastMonth: quotes.filter((quote) => inMonth(quote.receivedAt, lastMonth)).length,
    replyDays: average(
      replied.map((quote) =>
        businessDaysBetween(new Date(quote.receivedAt), new Date(quote.reply?.sentAt ?? "")),
      ),
    ),
    winRate: decided.length ? won.length / decided.length : 0,
    wonAmount: won.reduce((sum, quote) => sum + (quote.reply?.amount ?? 0), 0),
    decided: decided.length,
  };
};

export const visitStats = (visits: Visit[], today: Date) => {
  const upcoming = upcomingVisits(visits, today);
  return {
    pending: visits.filter((visit) => visit.status === "new").length,
    upcoming: upcoming.length,
  };
};

export const staffName = (id: string) => staff.find((member) => member.id === id)?.name ?? "";
