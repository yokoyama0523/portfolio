import {
  devices,
  funnel,
  reportsPage,
  topPages,
  trafficSources,
} from "../../content/office/reports";
import { ymd } from "../../lib/dates";
import { useShop } from "../../store/ShopContext";
import { dailyHash, delta, rangeOf } from "./data";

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

const total = (values: number[]) => values.reduce((sum, value) => sum + value, 0);

export function useAccessReport(now: Date, days: number) {
  const { orders } = useShop();
  const current = rangeOf(orders.all, now, days);
  const before = rangeOf(orders.all, now, days, days);
  const placedOn = (day: string) =>
    orders.all.filter((order) => ymd(new Date(order.at)) === day).length;
  const visitsOf = (keys: string[]) => keys.map((day) => sessionsOn(day, placedOn(day)));

  const daily = visitsOf(current.keys);
  const dailyBefore = visitsOf(before.keys);
  const sessions = total(daily);
  const placed = current.live.length;
  const weight = total(trafficSources.map((source) => source.share * source.cvr));

  return {
    kpis: {
      sessions: { value: sessions, delta: delta(sessions, total(dailyBefore)) },
      users: Math.round(sessions * (1 - RETURNING)),
      placed,
      bounce: BOUNCE + dailyHash(ymd(now), days) * BOUNCE_SPREAD,
    },
    trend: current.keys.map((day, i) => ({ day, now: daily[i], before: dailyBefore[i] })),
    sources: trafficSources.map((source) => ({
      id: source.id,
      label: source.label,
      visits: Math.round(sessions * source.share),
      orders: Math.round((placed * source.share * source.cvr) / weight),
    })),
    devices: devices.map((device) => ({ id: device.id, label: device.label, value: device.share })),
    funnel: [
      ...funnel.map((step) => ({
        id: step.id,
        label: step.label,
        value: Math.round(sessions * step.rate),
      })),
      { id: "done", label: reportsPage.access.funnelDone, value: placed },
    ],
    pages: topPages.map((page) => ({
      ...page,
      views: Math.round(sessions * VIEWS_PER_SESSION * page.share),
    })),
  };
}

type AccessReport = ReturnType<typeof useAccessReport>;
export type SourceRow = AccessReport["sources"][number];
export type PageRow = AccessReport["pages"][number];
