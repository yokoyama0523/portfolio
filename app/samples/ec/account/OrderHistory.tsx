import { useState } from "react";
import { image } from "../assets";
import { ConfirmDialog } from "../components/ConfirmDialog";
import { EmptyState } from "../components/EmptyState";
import { Img } from "../components/Img";
import { ShopButton } from "../components/ShopButton";
import { StatusPill } from "../components/StatusPill";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../components/ui/collapsible";
import { accountPage } from "../content/account";
import { useToast } from "../hooks/useToast";
import { deliveryWhen, longDate } from "../store/dates";
import { productById, yen } from "../store/pricing";
import { useShop } from "../store/ShopContext";
import type { Order } from "../store/types";

const text = accountPage.orders;

function OrderCard({ order }: { order: Order }) {
  const { orders } = useShop();
  const toast = useToast();
  const [confirming, setConfirming] = useState(false);
  const cancel = () => {
    orders.cancel(order.no);
    toast(text.cancelled);
  };
  const a = order.addr;
  return (
    <Collapsible className="mb-3 border border-line">
      <div className="grid grid-cols-head items-center gap-x-4 gap-y-2 bg-bg px-4 py-3 text-12">
        <div>
          <b className="font-en text-13 font-medium tracking-3">{order.no}</b>
          {"　"}
          <span>{longDate(new Date(order.at))}</span>
        </div>
        <StatusPill status={order.status} />
      </div>
      {order.items.map((item) => {
        const product = productById[item.id];
        const variant =
          product?.variants.find((v) => v.color === item.color) ?? product?.variants[0];
        return (
          <div
            key={`${item.id}|${item.color}|${item.size}`}
            className="grid grid-cols-order-line items-center gap-3 border-t border-line px-4 py-2.5 text-12.5"
          >
            {variant ? (
              <Img className="aspect-3/4 bg-bg object-cover" image={image(variant.images[0])} />
            ) : (
              <span />
            )}
            <div className="font-en tracking-4">
              {product ? product.name : item.id}
              <small className="block text-smaller text-mute">
                {item.color} / {item.size} / ×{item.qty}
              </small>
            </div>
            <div>{yen(item.price * item.qty)}</div>
          </div>
        );
      })}
      <div className="flex flex-wrap items-center justify-between gap-3 overflow-hidden border-t border-line px-4 py-2.5 text-12.5">
        <span>
          {text.total}
          <b className="font-medium">{yen(order.total)}</b>
          {text.shipping(order.ship ? ` ${yen(order.ship)}` : text.free)}
          {order.tracking && (
            <>
              {text.tracking}
              <b className="font-en font-medium">{order.tracking}</b>
            </>
          )}
        </span>
        <div className="flex gap-2">
          <CollapsibleTrigger asChild>
            <ShopButton type="button" tone="g" size="sm">
              {text.detail}
            </ShopButton>
          </CollapsibleTrigger>
          {order.status === text.cancellable ? (
            <ShopButton type="button" tone="g" size="sm" onClick={() => setConfirming(true)}>
              {text.cancel}
            </ShopButton>
          ) : text.returnable.includes(order.status) ? (
            <ShopButton type="button" tone="g" size="sm" onClick={() => toast(text.returned)}>
              {text.returnLabel}
            </ShopButton>
          ) : null}
        </div>
      </div>
      <CollapsibleContent className="grid grid-cols-detail gap-x-3 gap-y-1 border-t border-line px-4 py-3 text-12.5">
        <b className="font-medium">{text.labels.address}</b>
        <span>
          {a.name}　〒{a.zip} {a.pref}
          {a.addr1} {a.addr2}
        </span>
        <b className="font-medium">{text.labels.delivery}</b>
        <span>{deliveryWhen(order.delivery)}</span>
        <b className="font-medium">{text.labels.payment}</b>
        <span>{text.payNames[order.pay]}</span>
        <b className="font-medium">{text.labels.breakdown}</b>
        <span>
          {text.breakdown.sub}
          {yen(order.sub)}
          {text.breakdown.ship}
          {yen(order.ship)}
          {order.cod > 0 && `${text.breakdown.cod}${yen(order.cod)}`}
          {order.gift > 0 && `${text.breakdown.gift}${yen(order.gift)}`}
        </span>
      </CollapsibleContent>
      <ConfirmDialog
        open={confirming}
        onOpenChange={setConfirming}
        title={text.cancelConfirm}
        confirm={text.cancelAction}
        cancel={text.keep}
        onConfirm={cancel}
      />
    </Collapsible>
  );
}

export function OrderHistory({ email }: { email: string }) {
  const { orders } = useShop();
  const mine = orders.mine(email);
  if (mine.length === 0) return <EmptyState>{text.empty}</EmptyState>;
  return (
    <>
      {mine.map((order) => (
        <OrderCard key={order.no} order={order} />
      ))}
    </>
  );
}
