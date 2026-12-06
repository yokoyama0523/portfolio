import { orderStatus } from "../../content/orderStatus";
import { addDays } from "../../lib/dates";
import type { Rank } from "../../store/office/types";
import type { Order } from "../../store/types";

const YEAR = 365;

export const yearTotals = (orders: Order[], now: Date) => {
  const since = addDays(now, -YEAR).toISOString();
  const totals: Record<string, number> = {};
  for (const order of orders) {
    if (order.status === orderStatus.cancelled || order.at < since) continue;
    totals[order.email] = (totals[order.email] ?? 0) + order.total;
  }
  return totals;
};

export const rankOf = (ranks: Rank[], total: number) =>
  [...ranks].sort((a, b) => b.threshold - a.threshold).find((rank) => total >= rank.threshold) ??
  ranks[0];

export const nextRankOf = (ranks: Rank[], total: number) =>
  [...ranks].sort((a, b) => a.threshold - b.threshold).find((rank) => rank.threshold > total) ??
  null;
