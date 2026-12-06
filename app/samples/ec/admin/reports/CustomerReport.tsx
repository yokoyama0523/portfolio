import { useState } from "react";
import { Link } from "react-router";
import { customersPage } from "../../content/office/customers";
import { reportsPage } from "../../content/office/reports";
import { orderStatus } from "../../content/orderStatus";
import { useOffice } from "../../store/office/OfficeContext";
import { yen } from "../../store/pricing";
import { useShop } from "../../store/ShopContext";
import { customerHref } from "../customers/CustomerList";
import { rankOf, yearTotals } from "../customers/rank";
import { BarList, Kpi, KpiRow, Panel, ratio, useNow } from "../kit";
import { compactYen, initialOf } from "../stats";
import { avatar, tableBase, tableWrap, td, tdRight, th, thRight } from "../ui";
import { rangeOf } from "./data";
import { RangePicker } from "./RangePicker";

const text = reportsPage.customers;
const PREFS = 10;
const TOP = 10;

export function CustomerReport() {
  const { orders, users } = useShop();
  const office = useOffice();
  const now = useNow();
  const [days, setDays] = useState(30);
  if (!now) return null;
  const current = rangeOf(orders.all, now, days);
  const firstOrder: Record<string, string> = {};
  for (const order of orders.all)
    if (
      order.status !== orderStatus.cancelled &&
      (!firstOrder[order.email] || order.at < firstOrder[order.email])
    )
      firstOrder[order.email] = order.at;
  const byBuyer = new Map<string, { name: string; orders: number; sales: number }>();
  for (const order of current.live) {
    const row = byBuyer.get(order.email) ?? { name: order.name, orders: 0, sales: 0 };
    byBuyer.set(order.email, { ...row, orders: row.orders + 1, sales: row.sales + order.total });
  }
  const buyers = [...byBuyer.keys()];
  const fresh = buyers.filter((email) => current.inside(firstOrder[email] ?? ""));
  const memberOrders = current.live.filter((order) => users[order.email]).length;
  const sales = (list: typeof current.live) => list.reduce((sum, order) => sum + order.total, 0);
  const prefSales: Record<string, number> = {};
  for (const order of current.live)
    prefSales[order.addr.pref] = (prefSales[order.addr.pref] ?? 0) + order.total;
  const prefs = Object.entries(prefSales)
    .sort((a, b) => b[1] - a[1])
    .slice(0, PREFS)
    .map(([id, value]) => ({ id, label: id, value, display: compactYen(value) }));
  const ranks = office.data?.ranks ?? [];
  const year = yearTotals(orders.all, now);
  const rankRows = [
    ...ranks.map((rank) => {
      const value = sales(
        current.live.filter(
          (order) => users[order.email] && rankOf(ranks, year[order.email] ?? 0)?.id === rank.id,
        ),
      );
      return { id: rank.id, label: rank.name, value, display: compactYen(value) };
    }),
    (() => {
      const value = sales(current.live.filter((order) => !users[order.email]));
      return { id: "guest", label: customersPage.list.guest, value, display: compactYen(value) };
    })(),
  ];
  const freshSales = sales(current.live.filter((order) => fresh.includes(order.email)));
  const total = sales(current.live);
  const top = [...byBuyer.entries()].sort((a, b) => b[1].sales - a[1].sales).slice(0, TOP);

  return (
    <div className="grid grid-cols-one gap-4">
      <RangePicker value={days} onChange={setDays} />
      <KpiRow>
        <Kpi label={text.kpis.buyers} value={buyers.length} />
        <Kpi label={text.kpis.fresh} value={fresh.length} />
        <Kpi label={text.kpis.repeat} value={buyers.length - fresh.length} />
        <Kpi label={text.kpis.members} value={ratio(memberOrders, current.live.length)} />
      </KpiRow>
      <div className="grid grid-cols-two gap-4 max-md:grid-cols-one">
        <Panel title={text.byPref}>
          <BarList rows={prefs} />
        </Panel>
        <div className="grid content-start gap-4">
          <Panel title={text.byRank}>
            <BarList rows={rankRows} />
          </Panel>
          <Panel title={text.newVsRepeat}>
            <BarList
              rows={[
                {
                  id: "fresh",
                  label: text.fresh,
                  value: freshSales,
                  display: compactYen(freshSales),
                },
                {
                  id: "repeat",
                  label: text.repeat,
                  value: total - freshSales,
                  display: compactYen(total - freshSales),
                },
              ]}
            />
          </Panel>
        </div>
      </div>
      <Panel title={text.top} flush>
        <div className={tableWrap}>
          <table className={tableBase}>
            <thead>
              <tr>
                <th className={th}>{text.columns.customer}</th>
                <th className={thRight}>{text.columns.orders}</th>
                <th className={thRight}>{text.columns.sales}</th>
              </tr>
            </thead>
            <tbody>
              {top.map(([email, row]) => (
                <tr key={email}>
                  <td className={td}>
                    <span className="flex items-center gap-2.5">
                      <i className={avatar}>{initialOf(row.name)}</i>
                      <Link className="underline-offset-4 hover:underline" to={customerHref(email)}>
                        {row.name}
                      </Link>
                    </span>
                  </td>
                  <td className={tdRight}>{row.orders}</td>
                  <td className={tdRight}>{yen(row.sales)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}
