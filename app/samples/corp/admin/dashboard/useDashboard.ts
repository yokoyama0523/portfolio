import { startOfToday } from "../../lib/dates";
import type { OfficeData } from "../../store/office";
import {
  byDeadline,
  monthlyCounts,
  openQuote,
  quoteStats,
  upcomingVisits,
  urgencyOf,
} from "../../store/requests";

const TODO_LIMIT = 6;
const VISIT_LIMIT = 5;
const CHART_MONTHS = 6;

export function useDashboard(data: OfficeData) {
  const today = startOfToday();
  const todo = data.quotes
    .filter(openQuote)
    .sort(byDeadline(data.settings))
    .slice(0, TODO_LIMIT)
    .map((quote) => ({ quote, ...urgencyOf(quote, data.settings, today) }));
  return {
    today,
    stats: quoteStats(data.quotes, data.settings, today),
    todo,
    openCount: data.quotes.filter(openQuote).length,
    visits: upcomingVisits(data.visits, today).slice(0, VISIT_LIMIT),
    months: monthlyCounts(data.quotes, data.visits, today, CHART_MONTHS),
  };
}
