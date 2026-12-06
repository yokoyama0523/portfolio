import { islands } from "../content/shipping";
import { addDays } from "../lib/dates";
import type { Destination, Quote, Settings } from "./types";

const SUNDAY = 0;
const ZIP_LENGTH = 7;

export const islandOf = (zip: string) => {
  const code = zip.replace(/\D/g, "");
  if (code.length !== ZIP_LENGTH) return null;
  return (
    islands.find((island) => island.prefixes.some((prefix) => code.startsWith(prefix)))?.name ??
    null
  );
};

export const zoneOf = (settings: Settings, pref: string) =>
  settings.zones.find((zone) => zone.prefs.includes(pref)) ?? null;

export const quoteFor = (
  settings: Settings,
  sub: number,
  dest?: Destination | null,
): Quote | null => {
  const zone = dest ? zoneOf(settings, dest.pref) : null;
  if (!dest || !zone) return null;
  const island = islandOf(dest.zip);
  const waived = zone.free && sub >= settings.freeFrom;
  return {
    zone,
    island,
    fee: (waived ? 0 : zone.fee) + (island ? settings.islandFee : 0),
    days: zone.days + (island ? settings.islandDays : 0),
    waived,
  };
};

export const codFeeFor = (settings: Settings, amount: number) =>
  amount > settings.payLimit
    ? null
    : (settings.codTiers.find((tier) => amount <= tier.upTo)?.fee ?? null);

export const shipDay = (settings: Settings, now: Date) => {
  let day = now.getHours() < settings.cutoffHour ? new Date(now) : addDays(now, 1);
  if (day.getDay() === SUNDAY) day = addDays(day, 1);
  day.setHours(0, 0, 0, 0);
  return day;
};

export const earliestArrival = (settings: Settings, now: Date, quote: Quote) =>
  addDays(shipDay(settings, now), quote.days);
