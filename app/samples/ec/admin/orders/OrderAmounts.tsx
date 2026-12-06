import type { ReactNode } from "react";
import { officeCommon } from "../../content/office/nav";
import { ordersPage } from "../../content/office/orders";
import { cn } from "../../lib/utils";
import { yen } from "../../store/pricing";
import type { Order } from "../../store/types";

const text = ordersPage.detail;

export type Amounts = Pick<
  Order,
  "sub" | "discount" | "coupon" | "ship" | "cod" | "gift" | "total"
>;

type Props = { order: Amounts; shipNote?: ReactNode; shipUnknown?: boolean; className?: string };

function Line({ label, value, sale }: { label: ReactNode; value: string; sale?: boolean }) {
  return (
    <div className={cn("flex justify-between gap-4", sale && "text-sale")}>
      <dt className={sale ? undefined : "text-muted-foreground"}>{label}</dt>
      <dd className="font-en tabular-nums">{value}</dd>
    </div>
  );
}

export function OrderAmounts({ order, shipNote, shipUnknown = false, className }: Props) {
  return (
    <dl className={cn("grid gap-1.5 text-sm", className)}>
      <Line label={text.sub} value={yen(order.sub)} />
      {order.discount > 0 && (
        <Line label={text.discount(order.coupon)} value={`−${yen(order.discount)}`} sale />
      )}
      <Line
        label={
          <>
            {text.ship}
            {shipNote && <span className="ml-1.5 text-xs">{shipNote}</span>}
          </>
        }
        value={shipUnknown ? officeCommon.none : order.ship ? yen(order.ship) : text.free}
      />
      {order.cod > 0 && <Line label={text.cod} value={yen(order.cod)} />}
      {order.gift > 0 && <Line label={text.wrap} value={yen(order.gift)} />}
      <div className="mt-1.5 flex justify-between gap-4 border-t pt-3 text-base font-semibold">
        <dt>{text.total}</dt>
        <dd className="font-en tabular-nums">{yen(order.total)}</dd>
      </div>
    </dl>
  );
}
