import { useOffice } from "../../store/office/OfficeContext";
import { useShop } from "../../store/ShopContext";
import type { Order, User } from "../../store/types";
import { liveOrders } from "../stats";
import { rankOf, yearTotals } from "./rank";

const PERCENT = 100;

const prefOf = (user: User | null, order?: Order) =>
  (user ? (user.addresses.find((address) => address.main) ?? user.addresses[0])?.pref : "") ||
  order?.addr.pref ||
  "";

export function useCustomerRows(now: Date) {
  const { users, orders } = useShop();
  const office = useOffice();
  const byEmail = new Map<string, Order[]>();
  for (const order of liveOrders(orders.all))
    byEmail.set(order.email, [...(byEmail.get(order.email) ?? []), order]);
  const year = yearTotals(orders.all, now);
  const ranks = office.data?.ranks ?? [];
  const emails = [...new Set([...Object.keys(users), ...byEmail.keys()])];
  const rows = emails
    .map((email) => {
      const mine = byEmail.get(email) ?? [];
      const user = users[email] ?? null;
      return {
        email,
        user,
        name: user?.name ?? mine[0]?.name ?? email,
        kana: user?.kana ?? "",
        count: mine.length,
        total: mine.reduce((sum, order) => sum + order.total, 0),
        last:
          mine
            .map((order) => order.at)
            .sort()
            .at(-1) ?? "",
        pref: prefOf(user, mine[0]),
        since: user?.since ?? "",
        rank: user ? rankOf(ranks, year[email] ?? 0) : null,
      };
    })
    .sort((a, b) => b.total - a.total || b.since.localeCompare(a.since));

  const members = rows.filter((item) => item.user);
  const buyers = members.filter((item) => item.count > 0);
  const stats = {
    members: members.length,
    repeat: buyers.length
      ? Math.round((buyers.filter((item) => item.count > 1).length / buyers.length) * PERCENT)
      : 0,
    average: buyers.length ? buyers.reduce((sum, item) => sum + item.total, 0) / buyers.length : 0,
  };

  return { rows, stats };
}

export type CustomerRow = ReturnType<typeof useCustomerRows>["rows"][number];

export const customerTabs: Record<string, (item: CustomerRow) => boolean> = {
  all: (item) => item.user !== null,
  buyers: (item) => item.user !== null && item.count > 0,
  subscribed: (item) => item.user?.news === true,
  guests: (item) => item.user === null,
};
