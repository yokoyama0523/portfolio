import { toast } from "sonner";
import { Button } from "../../../components/ui/button";
import { adminPage } from "../../../content/admin";
import { ordersPage } from "../../../content/office/orders";
import { fromYmd, jpDate } from "../../../lib/dates";
import { useOffice } from "../../../store/office/OfficeContext";
import { yen } from "../../../store/pricing";
import { useShop } from "../../../store/ShopContext";
import { islandOf, zoneOf } from "../../../store/shipping";
import type { Order } from "../../../store/types";
import { StatusBadge } from "../../common/StatusBadge";
import { PageBlock } from "../../page/PageBlock";
import { OrderAmounts } from "../OrderAmounts";
import { cardOf, paymentStateOf, taxIn } from "../payment";
import { cvsDueOf } from "../shipment";
import { useOrderActions } from "../useOrderActions";

const text = ordersPage.detail;

export function OrderPayment({ order }: { order: Order }) {
  const { settings } = useShop();
  const office = useOffice();
  const actions = useOrderActions();
  const zone = zoneOf(settings, order.addr.pref);
  const state = paymentStateOf(settings, order);
  const card = cardOf(settings, order);

  return (
    <PageBlock title={text.summary}>
      <OrderAmounts
        order={order}
        shipNote={zone && adminPage.detail.shipZone(zone.name, islandOf(order.addr.zip))}
      />
      <p className="mt-1 text-right font-en text-xs text-muted-foreground">
        {text.tax(yen(taxIn(order.total, office.data?.tax.rate)))}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 border-t pt-4 text-sm">
        <span className="text-muted-foreground">{text.payment}</span>
        <span>{adminPage.orders.payNames[order.pay]}</span>
        {order.pay === "card" && (
          <span className="font-en text-xs text-muted-foreground">
            {text.cardInfo(card.brand, card.last4)}
          </span>
        )}
        <StatusBadge tone={state.settled ? "ok" : "warn"}>{state.label}</StatusBadge>
        {order.pay === "cvs" && !order.paid && (
          <>
            <span className="text-xs text-muted-foreground">
              {text.cvsDue(jpDate(fromYmd(cvsDueOf(settings, order))))}
            </span>
            <Button
              variant="outline"
              size="sm"
              className="ml-auto"
              onClick={() => {
                actions.markPaid(order);
                toast.success(text.paidDone);
              }}
            >
              {text.markPaid}
            </Button>
          </>
        )}
      </div>
    </PageBlock>
  );
}
