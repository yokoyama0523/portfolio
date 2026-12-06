import { customersPage } from "../../content/office/customers";
import { orderStatus } from "../../content/orderStatus";
import { useOffice } from "../../store/office/OfficeContext";
import { useShop } from "../../store/ShopContext";
import type { Order } from "../../store/types";
import { rankOf, yearTotals } from "../customers/rank";
import { rangeOf } from "./data";

const PREFS = 10;
const TOP = 10;

const sales = (list: Order[]) => list.reduce((sum, order) => sum + order.total, 0);

export function useCustomerReport(now: Date, days: number) {
  const { orders, users } = useShop();
  const office = useOffice();
  const current = rangeOf(orders.all, now, days);
  const live = current.live;

  const firstOrder: Record<string, string> = {};
  for (const order of orders.all)
    if (
      order.status !== orderStatus.cancelled &&
      (!firstOrder[order.email] || order.at < firstOrder[order.email])
    )
      firstOrder[order.email] = order.at;

  const byBuyer = new Map<string, { email: string; name: string; orders: number; sales: number }>();
  for (const order of live) {
    const row = byBuyer.get(order.email) ?? {
      email: order.email,
      name: order.name,
      orders: 0,
      sales: 0,
    };
    byBuyer.set(order.email, { ...row, orders: row.orders + 1, sales: row.sales + order.total });
  }
  const buyers = [...byBuyer.keys()];
  const fresh = new Set(buyers.filter((email) => current.inside(firstOrder[email] ?? "")));

  const prefSales: Record<string, number> = {};
  for (const order of live)
    prefSales[order.addr.pref] = (prefSales[order.addr.pref] ?? 0) + order.total;

  const ranks = office.data?.ranks ?? [];
  const year = yearTotals(orders.all, now);
  const rankIdOf = (order: Order) =>
    users[order.email] ? rankOf(ranks, year[order.email] ?? 0)?.id : "guest";
  const freshSales = sales(live.filter((order) => fresh.has(order.email)));

  return {
    kpis: {
      buyers: buyers.length,
      fresh: fresh.size,
      repeat: buyers.length - fresh.size,
      memberOrders: live.filter((order) => users[order.email]).length,
      orders: live.length,
    },
    byPref: Object.entries(prefSales)
      .sort((a, b) => b[1] - a[1])
      .slice(0, PREFS)
      .map(([id, value]) => ({ id, label: id, value })),
    byRank: [
      ...ranks.map((rank) => ({ id: rank.id, label: rank.name })),
      { id: "guest", label: customersPage.list.guest },
    ].map((rank) => ({
      ...rank,
      value: sales(live.filter((order) => rankIdOf(order) === rank.id)),
    })),
    split: { fresh: freshSales, repeat: sales(live) - freshSales },
    top: [...byBuyer.values()].sort((a, b) => b.sales - a.sales).slice(0, TOP),
  };
}

export type TopBuyer = ReturnType<typeof useCustomerReport>["top"][number];
