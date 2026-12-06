import { cva } from "class-variance-authority";
import { type StatusTone, statusKey } from "../content/orderStatus";
import { cn } from "../lib/utils";
import { Badge } from "./ui/badge";

const pill = cva(
  "gap-1.5 rounded-pill border-0 px-2.25 py-0.5 text-11 leading-snug font-normal before:size-1.5 before:rounded-circle before:bg-current",
  {
    variants: {
      tone: {
        received: "bg-received-soft text-received",
        preparing: "bg-preparing-soft text-preparing",
        shipped: "bg-ok-soft text-ok",
        done: "bg-done-soft text-mute",
        cancelled: "bg-sale-soft text-sale",
      },
    },
    defaultVariants: { tone: "done" },
  },
);

type Props = { status: string; label?: string; tone?: StatusTone };

export function StatusPill({ status, label = status, tone }: Props) {
  return <Badge className={cn(pill({ tone: tone ?? statusKey(status) }))}>{label}</Badge>;
}
