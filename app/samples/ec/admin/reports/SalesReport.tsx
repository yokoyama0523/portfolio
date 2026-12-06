import { useState } from "react";
import { adminPage } from "../../content/admin";
import { ordersPage } from "../../content/office/orders";
import { reportsPage } from "../../content/office/reports";
import { ymd } from "../../lib/dates";
import { useOffice } from "../../store/office/OfficeContext";
import { yen } from "../../store/pricing";
import { useShop } from "../../store/ShopContext";
import { DownloadIcon } from "../Icons";
import { BarList, Columns, download, Kpi, KpiRow, Panel, useNow } from "../kit";
import { compactYen, ordersCsv } from "../stats";
import { mute, secondary, tableBase, tableWrap, td, tdRight, th, thRight } from "../ui";
import { delta, netOf, rangeOf, refundsIn, signed, unitsOf } from "./data";
import { RangePicker } from "./RangePicker";

const text = reportsPage.sales;
const k = text.kpis;
const c = text.columns;

export function SalesReport() {
  const { orders } = useShop();
  const office = useOffice();
  const now = useNow();
  const [days, setDays] = useState(30);
  if (!now) return null;
  const returns = office.data?.returns ?? [];
  const current = rangeOf(orders.all, now, days);
  const before = rangeOf(orders.all, now, days, days);
  const sum = (list: typeof current.live, pick: (order: (typeof list)[number]) => number) =>
    list.reduce((total, order) => total + pick(order), 0);
  const gross = sum(current.live, (order) => order.total);
  const grossBefore = sum(before.live, (order) => order.total);
  const discount = sum(current.live, (order) => order.discount);
  const refund = refundsIn(returns, current.inside);
  const net = sum(current.live, netOf) - refund;
  const netBefore = sum(before.live, netOf) - refundsIn(returns, before.inside);
  const count = current.live.length;
  const average = count ? gross / count : 0;
  const averageBefore = before.live.length ? grossBefore / before.live.length : 0;

  const daily = current.keys.map((day) => {
    const list = current.live.filter((order) => ymd(new Date(order.at)) === day);
    return {
      day,
      orders: list.length,
      units: sum(list, unitsOf),
      gross: sum(list, (order) => order.sub),
      discount: sum(list, (order) => order.discount),
      ship: sum(list, (order) => order.ship + order.cod + order.gift),
      total: sum(list, (order) => order.total),
    };
  });
  const totals = daily.reduce(
    (all, row) => ({
      orders: all.orders + row.orders,
      units: all.units + row.units,
      gross: all.gross + row.gross,
      discount: all.discount + row.discount,
      ship: all.ship + row.ship,
      total: all.total + row.total,
    }),
    { orders: 0, units: 0, gross: 0, discount: 0, ship: 0, total: 0 },
  );
  const payments = (["card", "cvs", "cod"] as const).map((pay) => {
    const value = sum(
      current.live.filter((order) => order.pay === pay),
      (order) => order.total,
    );
    return { id: pay, label: adminPage.orders.payNames[pay], value, display: yen(value) };
  });
  const channels = (["web", "phone"] as const).map((channel) => {
    const value = sum(
      current.live.filter((order) => order.channel === channel),
      (order) => order.total,
    );
    return { id: channel, label: ordersPage.detail.channel[channel], value, display: yen(value) };
  });

  return (
    <div className="grid grid-cols-one gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <RangePicker value={days} onChange={setDays} />
        <button
          type="button"
          className={secondary}
          onClick={() =>
            download(
              text.csvName,
              ordersCsv(
                Object.values(c),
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
            )
          }
        >
          <DownloadIcon className="size-3.5" />
          {reportsPage.csv}
        </button>
      </div>
      <div>
        <KpiRow columns="grid-cols-three max-md:grid-cols-two">
          <Kpi label={k.gross} value={compactYen(gross)} note={signed(delta(gross, grossBefore))} />
          <Kpi label={k.net} value={compactYen(net)} note={signed(delta(net, netBefore))} />
          <Kpi label={k.orders} value={count} note={signed(delta(count, before.live.length))} />
          <Kpi
            label={k.average}
            value={yen(average)}
            note={signed(delta(average, averageBefore))}
          />
          <Kpi label={k.discount} value={yen(discount)} />
          <Kpi label={k.refund} value={yen(refund)} />
        </KpiRow>
        <p className={mute}>
          {reportsPage.compare}
          {text.netNote}
        </p>
      </div>
      <Panel title={text.chart}>
        <Columns
          data={daily.map((row) => ({ day: row.day, value: row.total }))}
          label={text.chart}
          format={yen}
        />
      </Panel>
      <div className="grid grid-cols-two gap-4 max-md:grid-cols-one">
        <Panel title={text.byPay}>
          <BarList rows={payments} />
        </Panel>
        <Panel title={text.byChannel}>
          <BarList rows={channels} />
        </Panel>
      </div>
      <Panel title={text.table} flush>
        <div className={`${tableWrap} max-h-modal overflow-y-auto`}>
          <table className={tableBase}>
            <thead className="sticky top-0">
              <tr>
                <th className={th}>{c.day}</th>
                <th className={thRight}>{c.orders}</th>
                <th className={thRight}>{c.units}</th>
                <th className={thRight}>{c.gross}</th>
                <th className={thRight}>{c.discount}</th>
                <th className={thRight}>{c.ship}</th>
                <th className={thRight}>{c.total}</th>
              </tr>
            </thead>
            <tbody>
              {[...daily].reverse().map((row) => (
                <tr key={row.day}>
                  <td className={`${td} font-en whitespace-nowrap tabular-nums`}>
                    {row.day.replace(/-/g, "/")}
                  </td>
                  <td className={tdRight}>{row.orders}</td>
                  <td className={tdRight}>{row.units}</td>
                  <td className={tdRight}>{yen(row.gross)}</td>
                  <td className={tdRight}>{row.discount ? `−${yen(row.discount)}` : "—"}</td>
                  <td className={tdRight}>{yen(row.ship)}</td>
                  <td className={tdRight}>{yen(row.total)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-admin-head font-medium">
                <td className={td}>{text.total}</td>
                <td className={tdRight}>{totals.orders}</td>
                <td className={tdRight}>{totals.units}</td>
                <td className={tdRight}>{yen(totals.gross)}</td>
                <td className={tdRight}>{totals.discount ? `−${yen(totals.discount)}` : "—"}</td>
                <td className={tdRight}>{yen(totals.ship)}</td>
                <td className={tdRight}>{yen(totals.total)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Panel>
    </div>
  );
}
