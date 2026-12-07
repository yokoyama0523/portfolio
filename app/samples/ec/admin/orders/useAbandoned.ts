import { useOffice } from "../../store/office/OfficeContext";
import type { AbandonedCart } from "../../store/office/types";

const HOUR = 3600000;

export type CartState = "open" | "reminded" | "recovered";

export const cartStateOf = (cart: AbandonedCart): CartState =>
  cart.recoveredNo ? "recovered" : cart.remindedAt ? "reminded" : "open";

export const cartTotal = (cart: AbandonedCart) =>
  cart.lines.reduce((sum, line) => sum + line.price * line.qty, 0);

export const hoursSince = (iso: string, now: Date) =>
  Math.max(1, Math.round((now.getTime() - new Date(iso).getTime()) / HOUR));

export function useAbandoned() {
  const office = useOffice();
  const carts = office.data?.abandoned ?? [];

  const remind = (ids: string[]) => {
    const at = new Date().toISOString();
    office.update("abandoned", (list) =>
      list.map((cart) => (ids.includes(cart.id) ? { ...cart, remindedAt: at } : cart)),
    );
  };

  return {
    carts,
    remind,
  };
}
