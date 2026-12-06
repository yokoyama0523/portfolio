import type { ReactNode } from "react";
import { Badge } from "../components/ui/badge";
import { statusKey } from "../content/orderStatus";
import { cn } from "../lib/utils";

const tones = {
  neutral: "bg-secondary text-secondary-foreground",
  ok: "bg-ok-soft text-ok",
  warn: "bg-received-soft text-received",
  info: "bg-preparing-soft text-preparing",
  sale: "bg-sale-soft text-sale",
  ink: "bg-primary text-primary-foreground",
} as const;

export type Tone = keyof typeof tones;

const orderTones: Record<string, Tone> = {
  received: "warn",
  preparing: "info",
  shipped: "ok",
  done: "neutral",
  cancelled: "sale",
};

export const orderTone = (status: string): Tone => orderTones[statusKey(status)] ?? "neutral";

type Props = { tone?: Tone; dot?: boolean; children: ReactNode; className?: string };

export function StatusBadge({ tone = "neutral", dot = false, children, className }: Props) {
  return (
    <Badge
      variant="secondary"
      className={cn("border-transparent font-normal", tones[tone], className)}
    >
      {dot && <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />}
      {children}
    </Badge>
  );
}

export function OrderStatusBadge({ status }: { status: string }) {
  return (
    <StatusBadge tone={orderTone(status)} dot>
      {status}
    </StatusBadge>
  );
}
