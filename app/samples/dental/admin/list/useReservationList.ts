import { useMemo, useState } from "react";
import { adminPage } from "../../content/admin";
import { addDays, fromYmd, startOfToday, ymd } from "../../lib/dates";
import type { Reservation, Source, Status } from "../../store/clinic";

const text = adminPage.list;
export type Period = (typeof text.periods)[number]["id"];

const inPeriod = (r: Reservation, period: Period, today: string, weekEnd: string) => {
  if (period === "today") return r.date === today;
  if (period === "week") return r.date >= today && r.date <= weekEnd;
  if (period === "past") return r.date < today;
  return r.date > today || (r.date === today && r.status === "booked");
};

export function useReservationList(reservations: Reservation[]) {
  const [period, setPeriod] = useState<Period>("upcoming");
  const [status, setStatus] = useState<Status | "all">("all");
  const [source, setSource] = useState<Source | "all">("all");
  const [query, setQuery] = useState("");

  const today = ymd(startOfToday());
  const q = query.trim();
  const rows = useMemo(() => {
    const weekEnd = ymd(addDays(fromYmd(today), 6));
    return reservations
      .filter((r) => inPeriod(r, period, today, weekEnd))
      .filter((r) => status === "all" || r.status === status)
      .filter((r) => source === "all" || r.source === source)
      .filter(
        (r) =>
          !q || r.name.includes(q) || r.kana.includes(q) || r.tel.includes(q) || r.id.includes(q),
      );
  }, [reservations, period, status, source, q, today]);

  return {
    rows,
    period,
    setPeriod,
    status,
    setStatus: (value: string) => setStatus(value as Status | "all"),
    source,
    setSource: (value: string) => setSource(value as Source | "all"),
    query,
    setQuery,
  };
}
