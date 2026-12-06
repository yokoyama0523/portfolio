import { orderStatus } from "../../content/orderStatus";
import { addDays, ymd } from "../../lib/dates";
import type { ReturnRequest } from "../../store/office/types";
import type { Order } from "../../store/types";

export const rangeOf = (orders: Order[], now: Date, days: number, back = 0) => {
  const keys = Array.from({ length: days }, (_, i) => ymd(addDays(now, i - days + 1 - back)));
  const first = keys[0];
  const last = keys[keys.length - 1];
  const inside = (iso: string) => {
    const day = ymd(new Date(iso));
    return day >= first && day <= last;
  };
  const live = orders.filter((order) => order.status !== orderStatus.cancelled && inside(order.at));
  return { keys, first, last, inside, live };
};

export const refundsIn = (returns: ReturnRequest[], inside: (iso: string) => boolean) =>
  returns
    .filter((item) => item.kind === "refund" && item.status === "done" && inside(item.at))
    .reduce((sum, item) => sum + item.refund, 0);

export const unitsOf = (order: Order) => order.items.reduce((sum, item) => sum + item.qty, 0);

export const netOf = (order: Order) => order.sub - order.discount;

export const delta = (now: number, before: number) =>
  before ? Math.round(((now - before) / before) * 100) : 0;

export const signed = (value: number) => `${value > 0 ? "+" : ""}${value}%`;

export const dailyHash = (day: string, salt: number) => {
  let hash = Math.imul(salt + 1, 0x9e3779b1);
  for (const char of day) hash = Math.imul(hash ^ char.charCodeAt(0), 0x5bd1e995);
  hash ^= hash >>> 15;
  hash = Math.imul(hash, 0x2c1b3c6d);
  hash ^= hash >>> 12;
  return (hash >>> 0) / 0x100000000;
};
