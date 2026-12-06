import { useState } from "react";
import {
  devices,
  funnel,
  reportsPage,
  topPages,
  trafficSources,
} from "../../content/office/reports";
import { ymd } from "../../lib/dates";
import { useShop } from "../../store/ShopContext";
import { BarList, Columns, Kpi, KpiRow, Panel, ratio, useNow } from "../kit";
import { mute, tableBase, tableWrap, td, tdRight, th, thRight } from "../ui";
import { dailyHash, delta, rangeOf, signed } from "./data";
import { RangePicker } from "./RangePicker";

const text = reportsPage.access;
const c = text.columns;
const BASE = 150;
const SPREAD = 90;
const WEEKEND = 1.2;
const PER_ORDER = 18;
const RETURNING = 0.22;
const BOUNCE = 0.38;
const BOUNCE_SPREAD = 0.08;
const VIEWS_PER_SESSION = 1.8;

const sessionsOn = (day: string, placed: number) => {
  const weekday = new Date(`${day}T00:00`).getDay();
  const lift = weekday === 0 || weekday === 6 ? WEEKEND : 1;
  return Math.round((BASE + dailyHash(day, 7) * SPREAD) * lift + placed * PER_ORDER);
};

const count = (value: number) => value.toLocaleString("ja-JP");

export function AccessReport() {
  const { orders } = useShop();
  const now = useNow();
  const [days, setDays] = useState(30);
  if (!now) return null;
  const current = rangeOf(orders.all, now, days);
  const before = rangeOf(orders.all, now, days, days);
  const placedOn = (day: string) =>
    orders.all.filter((order) => ymd(new Date(order.at)) === day).length;
  const daily = current.keys.map((day) => ({ day, value: sessionsOn(day, placedOn(day)) }));
  const sessions = daily.reduce((sum, row) => sum + row.value, 0);
  const sessionsBefore = before.keys.reduce((sum, day) => sum + sessionsOn(day, placedOn(day)), 0);
  const placed = current.live.length;
  const weight = trafficSources.reduce((sum, source) => sum + source.share * source.cvr, 0);
  const sources = trafficSources.map((source) => {
    const visits = Math.round(sessions * source.share);
    const share = (source.share * source.cvr) / weight;
    return { ...source, visits, orders: Math.round(placed * share) };
  });
  const bounce = BOUNCE + dailyHash(ymd(now), days) * BOUNCE_SPREAD;
  const steps = [
    ...funnel.map((step) => ({
      id: step.id,
      label: step.label,
      value: Math.round(sessions * step.rate),
    })),
    { id: "done", label: text.funnelDone, value: placed },
  ];

  return (
    <div className="grid grid-cols-one gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <RangePicker value={days} onChange={setDays} />
        <p className={mute}>{text.note}</p>
      </div>
      <KpiRow>
        <Kpi
          label={text.kpis.sessions}
          value={count(sessions)}
          note={signed(delta(sessions, sessionsBefore))}
        />
        <Kpi label={text.kpis.users} value={count(Math.round(sessions * (1 - RETURNING)))} />
        <Kpi label={text.kpis.cvr} value={ratio(placed, sessions)} />
        <Kpi label={text.kpis.bounce} value={`${(bounce * 100).toFixed(1)}%`} />
      </KpiRow>
      <Panel title={text.chart}>
        <Columns data={daily} label={text.chart} format={count} />
      </Panel>
      <div className="grid grid-cols-two gap-4 max-md:grid-cols-one">
        <Panel title={text.sources} flush>
          <div className={tableWrap}>
            <table className={tableBase}>
              <thead>
                <tr>
                  <th className={th}>{c.source}</th>
                  <th className={thRight}>{c.sessions}</th>
                  <th className={thRight}>{c.orders}</th>
                  <th className={thRight}>{c.cvr}</th>
                </tr>
              </thead>
              <tbody>
                {sources.map((source) => (
                  <tr key={source.id}>
                    <td className={`${td} whitespace-nowrap`}>{source.label}</td>
                    <td className={tdRight}>{count(source.visits)}</td>
                    <td className={tdRight}>{source.orders}</td>
                    <td className={tdRight}>{ratio(source.orders, source.visits)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
        <div className="grid content-start gap-4">
          <Panel title={text.devices}>
            <BarList
              rows={devices.map((device) => ({
                id: device.id,
                label: device.label,
                value: device.share,
                display: `${Math.round(device.share * 100)}%`,
              }))}
              max={1}
            />
          </Panel>
          <Panel title={text.funnel}>
            <BarList
              rows={steps.map((step) => ({
                id: step.id,
                label: step.label,
                value: step.value,
                display: count(step.value),
              }))}
            />
          </Panel>
        </div>
      </div>
      <Panel title={text.pages} flush>
        <div className={tableWrap}>
          <table className={tableBase}>
            <thead>
              <tr>
                <th className={th}>{c.page}</th>
                <th className={thRight}>{c.views}</th>
              </tr>
            </thead>
            <tbody>
              {topPages.map((page) => (
                <tr key={page.path}>
                  <td className={td}>
                    <span className="block">{page.label}</span>
                    <span className={`${mute} font-en`}>{page.path}</span>
                  </td>
                  <td className={tdRight}>
                    {count(Math.round(sessions * VIEWS_PER_SESSION * page.share))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}
