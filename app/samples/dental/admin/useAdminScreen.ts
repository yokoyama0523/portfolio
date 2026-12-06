import { useCallback, useEffect, useState } from "react";
import { fromYmd, startOfToday } from "../lib/dates";
import type { Reservation } from "../store/clinic";

export type Slot = { date: string; time: string; chair: number };

type SheetState = { kind: "reservation"; id: string } | { kind: "new"; slot: Slot } | null;

export function useAdminScreen(reservations: Reservation[]) {
  const [date, setDate] = useState<Date | null>(null);
  const [sheet, setSheet] = useState<SheetState>(null);
  const [newsId, setNewsId] = useState<string | null>(null);

  useEffect(() => setDate(startOfToday()), []);

  const openReservation = useCallback((id: string) => setSheet({ kind: "reservation", id }), []);

  const openFromList = useCallback(
    (id: string) => {
      const found = reservations.find((r) => r.id === id);
      if (found) setDate(fromYmd(found.date));
      setSheet({ kind: "reservation", id });
    },
    [reservations],
  );

  return {
    date,
    setDate,
    sheet,
    newsId,
    openReservation,
    openFromList,
    openNew: useCallback((slot: Slot) => setSheet({ kind: "new", slot }), []),
    closeSheet: useCallback(() => setSheet(null), []),
    openNews: setNewsId,
    closeNews: useCallback(() => setNewsId(null), []),
  };
}

export type AdminScreen = ReturnType<typeof useAdminScreen>;
