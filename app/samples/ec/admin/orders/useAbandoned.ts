import { useOffice } from "../../store/office/OfficeContext";
import type { AbandonedCart } from "../../store/office/types";

const HOUR = 3600000;
const WINDOW_DAYS = 30;

export type CartState = "open" | "reminded" | "recovered";

export const cartStateOf = (cart: AbandonedCart): CartState =>
  cart.recoveredNo ? "recovered" : cart.remindedAt ? "reminded" : "open";

export const cartTotal = (cart: AbandonedCart) =>
  cart.lines.reduce((sum, line) => sum + line.price * line.qty, 0);

export const hoursSince = (iso: string, now: Date) =>
  Math.max(1, Math.round((now.getTime() - new Date(iso).getTime()) / HOUR));

export function useAbandoned(now: Date) {
  const office = useOffice();
  const carts = office.data?.abandoned ?? [];
  const since = now.getTime() - WINDOW_DAYS * 24 * HOUR;
  const recent = carts.filter((cart) => new Date(cart.at).getTime() >= since);
  const recovered = recent.filter((cart) => cart.recoveredNo).length;
  const reminded = recent.filter((cart) => cart.remindedAt).length;

  const remind = (ids: string[]) => {
    const at = new Date().toISOString();
    office.update("abandoned", (list) =>
      list.map((cart) => (ids.includes(cart.id) ? { ...cart, remindedAt: at } : cart)),
    );
  };

  return {
    carts,
    stats: {
      count: recent.length,
      value: recent.reduce((sum, cart) => sum + cartTotal(cart), 0),
      recovered,
      rate: reminded ? Math.round((recovered / reminded) * 100) : 0,
    },
    remind,
  };
}
