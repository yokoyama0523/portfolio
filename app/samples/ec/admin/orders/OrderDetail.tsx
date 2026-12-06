import { PrinterIcon, Undo2Icon } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { toast } from "sonner";
import { Button } from "../../components/ui/button";
import { ordersPage } from "../../content/office/orders";
import { orderStatus } from "../../content/orderStatus";
import { paths } from "../../content/paths";
import { useShop } from "../../store/ShopContext";
import type { Order } from "../../store/types";
import { ConfirmButton } from "../common/ConfirmButton";
import { EmptyState } from "../common/EmptyState";
import { OrderStatusBadge } from "../common/OrderStatusBadge";
import { PageHeader } from "../common/PageHeader";
import { StatusBadge } from "../common/StatusBadge";
import type { ScreenProps } from "../screens";
import { timeStamp } from "../stats";
import { useNow } from "../useNow";
import { OrderCustomer } from "./detail/OrderCustomer";
import { OrderFulfillment } from "./detail/OrderFulfillment";
import { OrderItems } from "./detail/OrderItems";
import { OrderPayment } from "./detail/OrderPayment";
import { OrderStatusPanel } from "./detail/OrderStatusPanel";
import { OrderTimeline } from "./detail/OrderTimeline";
import { ReturnForm } from "./ReturnForm";
import { Slip } from "./Slip";
import { awaitingPayment } from "./shipment";
import { useOrderActions } from "./useOrderActions";

const text = ordersPage.detail;
const back = { to: paths.admin("orders"), label: text.back };

function Detail({ order, now }: { order: Order; now: Date }) {
  const actions = useOrderActions();
  const [slip, setSlip] = useState(false);
  const [returning, setReturning] = useState(false);
  const cancellable =
    order.status === orderStatus.received || order.status === orderStatus.preparing;
  const returnable = order.status === orderStatus.shipped || order.status === orderStatus.done;

  return (
    <>
      <PageHeader
        title={<span className="font-en">{order.no}</span>}
        back={back}
        meta={
          <>
            <OrderStatusBadge status={order.status} />
            {awaitingPayment(order) && (
              <StatusBadge tone="warn">{ordersPage.list.waiting}</StatusBadge>
            )}
          </>
        }
        description={`${text.placed(timeStamp(order.at))}　${text.channel[order.channel]}`}
        actions={
          <>
            <Button variant="outline" onClick={() => setSlip(true)}>
              <PrinterIcon />
              {text.print}
            </Button>
            {returnable && (
              <Button variant="outline" onClick={() => setReturning(true)}>
                <Undo2Icon />
                {text.returnStart}
              </Button>
            )}
            {cancellable && (
              <ConfirmButton
                title={text.cancel}
                description={text.cancelConfirm}
                confirm={text.cancel}
                destructive
                onConfirm={() => {
                  actions.setStatus(order, orderStatus.cancelled);
                  toast.success(text.cancelled(order.no));
                }}
              >
                <Button variant="ghost" className="text-destructive hover:text-destructive">
                  {text.cancel}
                </Button>
              </ConfirmButton>
            )}
          </>
        }
      />
      <div className="grid grid-cols-page items-start gap-4 max-xl:grid-cols-one">
        <div className="grid gap-4">
          <OrderItems order={order} />
          <OrderFulfillment key={`${order.status}-${order.tracking}`} order={order} />
          <OrderPayment order={order} />
          <OrderTimeline order={order} now={now} />
        </div>
        <div className="grid gap-4">
          <OrderStatusPanel key={order.status} order={order} />
          <OrderCustomer order={order} />
        </div>
      </div>
      <Slip orders={[order]} open={slip} onOpenChange={setSlip} />
      <ReturnForm order={order} open={returning} onOpenChange={setReturning} />
    </>
  );
}

export function OrderDetail({ id }: ScreenProps) {
  const { orders } = useShop();
  const now = useNow();
  const order = orders.all.find((item) => item.no === id);
  if (!now) return null;
  if (!order)
    return (
      <EmptyState
        title={text.notFound}
        action={
          <Button variant="outline" asChild>
            <Link to={back.to}>{back.label}</Link>
          </Button>
        }
      />
    );
  return <Detail order={order} now={now} />;
}
