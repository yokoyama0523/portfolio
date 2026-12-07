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
import { StatusBadge } from "../common/StatusBadge";
import { Page } from "../page/Page";
import { PageActionBar } from "../page/PageActionBar";
import { PageBlock } from "../page/PageBlock";
import { PageDescription } from "../page/PageDescription";
import { PageLayout } from "../page/PageLayout";
import { PageTitle } from "../page/PageTitle";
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

function Detail({ order, now }: { order: Order; now: Date }) {
  const actions = useOrderActions();
  const [slip, setSlip] = useState(false);
  const [returning, setReturning] = useState(false);
  const cancellable =
    order.status === orderStatus.received || order.status === orderStatus.preparing;
  const returnable = order.status === orderStatus.shipped || order.status === orderStatus.done;

  return (
    <Page>
      <PageTitle>
        <span className="font-en">{order.no}</span>
        <OrderStatusBadge status={order.status} />
        {awaitingPayment(order) && <StatusBadge tone="warn">{ordersPage.list.waiting}</StatusBadge>}
      </PageTitle>
      <PageDescription>
        {text.placed(timeStamp(order.at))}　{text.channel[order.channel]}
      </PageDescription>
      <PageActionBar>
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
        {returnable && (
          <Button variant="outline" onClick={() => setReturning(true)}>
            <Undo2Icon />
            {text.returnStart}
          </Button>
        )}
        <Button variant="outline" onClick={() => setSlip(true)}>
          <PrinterIcon />
          {text.print}
        </Button>
      </PageActionBar>
      <PageLayout>
        <PageBlock column="main" layout="bare">
          <div className="space-y-4">
            <OrderItems order={order} />
            <OrderFulfillment key={`${order.status}-${order.tracking}`} order={order} />
            <OrderPayment order={order} />
            <OrderTimeline order={order} now={now} />
          </div>
        </PageBlock>
        <PageBlock column="side" layout="bare">
          <div className="space-y-4">
            <OrderStatusPanel key={order.status} order={order} />
            <OrderCustomer order={order} />
          </div>
        </PageBlock>
      </PageLayout>
      <Slip orders={[order]} open={slip} onOpenChange={setSlip} />
      <ReturnForm order={order} open={returning} onOpenChange={setReturning} />
    </Page>
  );
}

export function OrderDetail({ id }: ScreenProps) {
  const { orders } = useShop();
  const now = useNow();
  const order = orders.all.find((item) => item.no === id);
  if (!now) return null;
  if (!order)
    return (
      <Page>
        <PageTitle>{text.back}</PageTitle>
        <EmptyState
          title={text.notFound}
          action={
            <Button variant="outline" asChild>
              <Link to={paths.admin("orders")}>{text.back}</Link>
            </Button>
          }
        />
      </Page>
    );
  return <Detail order={order} now={now} />;
}
