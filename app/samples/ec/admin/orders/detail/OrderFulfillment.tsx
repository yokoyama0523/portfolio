import { useId, useState } from "react";
import { toast } from "sonner";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { officeCommon } from "../../../content/office/nav";
import { ordersPage } from "../../../content/office/orders";
import { orderStatus } from "../../../content/orderStatus";
import { fromYmd, jpDate, ymd } from "../../../lib/dates";
import { deliveryWhen } from "../../../store/dates";
import { useShop } from "../../../store/ShopContext";
import type { Order } from "../../../store/types";
import { FormRow } from "../../common/FormRow";
import { OrderStatusBadge } from "../../common/OrderStatusBadge";
import { StatusBadge } from "../../common/StatusBadge";
import { PageBlock } from "../../page/PageBlock";
import { useNow } from "../../useNow";
import { awaitingPayment, shipByOf } from "../shipment";
import { useOrderActions } from "../useOrderActions";

const text = ordersPage.detail;

export function OrderFulfillment({ order }: { order: Order }) {
  const { settings } = useShop();
  const actions = useOrderActions();
  const now = useNow();
  const trackingId = useId();
  const [tracking, setTracking] = useState(order.tracking);
  const waiting = awaitingPayment(order);
  const open = order.status === orderStatus.received || order.status === orderStatus.preparing;
  const shipBy = shipByOf(settings, order);
  const late = now !== null && shipBy < ymd(now);
  const ready = !waiting && tracking.trim() !== "";

  return (
    <PageBlock
      title={text.fulfill}
      action={
        open ? (
          late && <StatusBadge tone="sale">{text.late}</StatusBadge>
        ) : (
          <OrderStatusBadge status={order.status} />
        )
      }
    >
      <dl className="grid grid-cols-detail gap-x-3 gap-y-2.5 text-sm">
        <dt className="text-muted-foreground">{text.carrier}</dt>
        <dd>{text.carrierName}</dd>
        <dt className="text-muted-foreground">{open ? text.shipBy : text.shippedAt}</dt>
        <dd className="font-en tabular-nums">
          {jpDate(fromYmd(open ? shipBy : order.shippedAt || shipBy))}
        </dd>
        <dt className="text-muted-foreground">{text.delivery}</dt>
        <dd>{deliveryWhen(order.delivery)}</dd>
        {!open && (
          <>
            <dt className="text-muted-foreground">{text.tracking}</dt>
            <dd className="font-en">{order.tracking || officeCommon.none}</dd>
          </>
        )}
      </dl>
      {open && (
        <form
          className="mt-4 flex flex-wrap items-end gap-2 border-t pt-4"
          onSubmit={(event) => {
            event.preventDefault();
            if (!ready) return;
            actions.ship(order, tracking.trim());
            toast.success(text.saved(order.no));
          }}
        >
          <FormRow
            id={trackingId}
            label={text.tracking}
            hint={waiting ? text.waitPayment : undefined}
            className="flex-1"
          >
            <Input
              id={trackingId}
              className="font-en"
              value={tracking}
              placeholder={text.trackingPlaceholder}
              inputMode="numeric"
              onChange={(event) => setTracking(event.target.value)}
            />
          </FormRow>
          <Button type="submit" disabled={!ready}>
            {text.shipNow}
          </Button>
        </form>
      )}
    </PageBlock>
  );
}
