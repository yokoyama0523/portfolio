import { adminPage } from "../../content/admin";
import { ordersPage } from "../../content/office/orders";
import { reportsPage } from "../../content/office/reports";
import { ymd } from "../../lib/dates";
import { download } from "../../lib/download";
import { useOffice } from "../../store/office/OfficeContext";
import { useShop } from "../../store/ShopContext";
import type { Order } from "../../store/types";
import { ordersCsv } from "../stats";
import { delta, netOf, rangeOf, refundsIn, unitsOf } from "./data";

const text = reportsPage.sales;
const payments = ["card", "cvs", "cod"] as const;
const channels = ["web", "phone"] as const;

const sum = (list: Order[], pick: (order: Order) => number) =>
  list.reduce((total, order) => total + pick(order), 0);

const dayOf = (day: string, list: Order[]) => ({
  day,
  orders: list.length,
  units: sum(list, unitsOf),
  gross: sum(list, (order) => order.sub),
  discount: sum(list, (order) => order.discount),
  ship: sum(list, (order) => order.ship + order.cod + order.gift),
  total: sum(list, (order) => order.total),
});

export type SalesDay = ReturnType<typeof dayOf>;

export function useSalesReport(now: Date, days: number) {
  const { orders } = useShop();
  const office = useOffice();
  const returns = office.data?.returns ?? [];
  const current = rangeOf(orders.all, now, days);
  const before = rangeOf(orders.all, now, days, days);
  const on = (list: Order[], day: string) =>
    list.filter((order) => ymd(new Date(order.at)) === day);

  const gross = sum(current.live, (order) => order.total);
  const grossBefore = sum(before.live, (order) => order.total);
  const refund = refundsIn(returns, current.inside);
  const net = sum(current.live, netOf) - refund;
  const netBefore = sum(before.live, netOf) - refundsIn(returns, before.inside);
  const count = current.live.length;
  const average = count ? gross / count : 0;
  const averageBefore = before.live.length ? grossBefore / before.live.length : 0;

  const daily = current.keys.map((day) => dayOf(day, on(current.live, day)));
  const totals = dayOf(text.total, current.live);
  const trend = current.keys.map((day, i) => ({
    day,
    now: daily[i].total,
    before: sum(on(before.live, before.keys[i]), (order) => order.total),
  }));

  const share = (label: string, id: string, list: Order[]) => ({
    id,
    label,
    value: sum(list, (order) => order.total),
  });

  return {
    kpis: {
      gross: { value: gross, delta: delta(gross, grossBefore) },
      net: { value: net, delta: delta(net, netBefore) },
      orders: { value: count, delta: delta(count, before.live.length) },
      average: { value: average, delta: delta(average, averageBefore) },
      discount: sum(current.live, (order) => order.discount),
      refund,
    },
    daily,
    totals,
    trend,
    byPay: payments.map((pay) =>
      share(
        adminPage.orders.payNames[pay],
        pay,
        current.live.filter((order) => order.pay === pay),
      ),
    ),
    byChannel: channels.map((channel) =>
      share(
        ordersPage.detail.channel[channel],
        channel,
        current.live.filter((order) => order.channel === channel),
      ),
    ),
    exportCsv: () =>
      download(
        text.csvName,
        ordersCsv(
          Object.values(text.columns),
          daily.map((row) => [
            row.day,
            row.orders,
            row.units,
            row.gross,
            row.discount,
            row.ship,
            row.total,
          ]),
        ),
      ),
  };
}
