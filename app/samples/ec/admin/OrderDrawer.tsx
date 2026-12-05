import { useEffect } from "react";
import { Img } from "~/samples/shared/Img";
import { image } from "../assets";
import { StatusPill } from "../components/StatusPill";
import { adminPage } from "../content/admin";
import { productById, yen } from "../store/pricing";
import type { Order } from "../store/types";
import { note } from "../ui";
import { timeStamp } from "./stats";
import { thumb } from "./ui";

const text = adminPage.detail;

const list = "grid grid-cols-detail gap-x-3 gap-y-1.5 text-12.5";
const term = "text-mute";

function Detail({ order }: { order: Order }) {
  const a = order.addr;
  return (
    <>
      <h2 className="mb-3 text-15 font-medium">{order.no}</h2>
      <dl className={list}>
        <dt className={term}>{text.at}</dt>
        <dd>{timeStamp(order.at)}</dd>
        <dt className={term}>{text.status}</dt>
        <dd>
          <StatusPill status={order.status} />
        </dd>
        <dt className={term}>{text.name}</dt>
        <dd>{order.name}</dd>
        <dt className={term}>{text.email}</dt>
        <dd>{order.email}</dd>
        <dt className={term}>{text.address}</dt>
        <dd>
          〒{a.zip} {a.pref}
          {a.addr1} {a.addr2}
          <br />
          {a.tel}
        </dd>
        <dt className={term}>{text.delivery}</dt>
        <dd>
          {order.delivery.date}　{order.delivery.time}
          {order.gift > 0 && text.gift}
        </dd>
        <dt className={term}>{text.payment}</dt>
        <dd>{adminPage.payShort[order.pay]}</dd>
        <dt className={term}>{text.tracking}</dt>
        <dd>{order.tracking || text.none}</dd>
      </dl>
      <div className="mt-3.5">
        {order.items.map((item) => {
          const product = productById[item.id];
          const variant =
            product?.variants.find((v) => v.color === item.color) ?? product?.variants[0];
          return (
            <div
              key={`${item.id}|${item.color}|${item.size}`}
              className="grid grid-cols-drawer-line items-center gap-2.5 border-t border-line py-2 text-12.5"
            >
              {variant ? <Img className={thumb} image={image(variant.images[0])} /> : <span />}
              <div>
                {product?.name ?? item.id}
                <br />
                <span className={note}>
                  {item.color}／{item.size}　×{item.qty}
                </span>
              </div>
              <div>{yen(item.price * item.qty)}</div>
            </div>
          );
        })}
      </div>
      <dl className={`${list} mt-3 border-t border-ink pt-2.5`}>
        <dt className={term}>{text.sub}</dt>
        <dd>{yen(order.sub)}</dd>
        {order.discount > 0 && (
          <>
            <dt className={term}>{text.coupon}</dt>
            <dd>
              −{yen(order.discount)}（{order.coupon ?? ""}）
            </dd>
          </>
        )}
        <dt className={term}>{text.ship}</dt>
        <dd>{yen(order.ship)}</dd>
        {order.cod > 0 && (
          <>
            <dt className={term}>{text.cod}</dt>
            <dd>{yen(order.cod)}</dd>
          </>
        )}
        {order.gift > 0 && (
          <>
            <dt className={term}>{text.wrap}</dt>
            <dd>{yen(order.gift)}</dd>
          </>
        )}
        <dt className={term}>
          <b>{text.total}</b>
        </dt>
        <dd>
          <b className="font-medium">{yen(order.total)}</b>
        </dd>
      </dl>
    </>
  );
}

type Props = { order: Order | null; open: boolean; onClose: () => void };

export function OrderDrawer({ order, open, onClose }: Props) {
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [onClose]);
  return (
    <aside
      className="fixed inset-y-0 right-0 z-60 w-dt translate-x-full overflow-auto bg-w p-6 shadow-drawer transition-transform duration-350 data-on:translate-x-0 motion-reduce:transition-none"
      data-on={open || undefined}
      aria-label={text.label}
      aria-hidden={!open}
    >
      <button type="button" className="absolute top-5.5 right-5 text-12.5" onClick={onClose}>
        {text.close}
      </button>
      {order && <Detail order={order} />}
    </aside>
  );
}
