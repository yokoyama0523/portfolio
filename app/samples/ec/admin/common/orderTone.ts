import { type StatusTone, statusKey } from "../../content/orderStatus";
import type { Tone } from "./StatusBadge";

const orderTones: Record<StatusTone, Tone> = {
  received: "warn",
  preparing: "info",
  shipped: "ok",
  done: "neutral",
  cancelled: "sale",
};

export const orderTone = (status: string): Tone => orderTones[statusKey(status)];
