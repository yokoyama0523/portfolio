import { statusKey } from "../content/orderStatus";

const base =
  "inline-flex items-center gap-1.5 rounded-pill px-2.25 py-0.5 text-11 leading-snug whitespace-nowrap before:size-1.5 before:rounded-circle before:bg-current";
const tones: Record<string, string> = {
  received: "bg-received-soft text-received",
  preparing: "bg-preparing-soft text-preparing",
  shipped: "bg-ok-soft text-ok",
  done: "bg-done-soft text-mute",
  cancelled: "bg-sale-soft text-sale",
};

export function StatusPill({
  status,
  label = status,
  tone,
}: {
  status: string;
  label?: string;
  tone?: keyof typeof tones;
}) {
  return (
    <span className={`${base} ${tones[tone ?? statusKey(status)] ?? tones.done}`}>{label}</span>
  );
}
