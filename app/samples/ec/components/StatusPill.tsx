import { statusKey } from "../content/orderStatus";

const base = "inline-block rounded-pill border px-2 py-px text-11 whitespace-nowrap";
const tones: Record<string, string> = {
  received: "border-received-edge text-received",
  preparing: "border-preparing-edge text-preparing",
  shipped: "border-ok text-ok",
  done: "border-line text-mute",
  cancelled: "border-sale text-sale",
};

export function StatusPill({ status, label = status }: { status: string; label?: string }) {
  return <span className={`${base} ${tones[statusKey(status)] ?? "border-line"}`}>{label}</span>;
}
