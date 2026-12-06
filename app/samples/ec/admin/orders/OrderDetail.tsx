import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import { image } from "../../assets";
import { Img } from "../../components/Img";
import { StatusPill } from "../../components/StatusPill";
import { adminPage } from "../../content/admin";
import { officeCommon } from "../../content/office/nav";
import { ordersPage } from "../../content/office/orders";
import { colorCodes } from "../../content/office/products";
import { orderStatus, orderStatuses } from "../../content/orderStatus";
import { paths } from "../../content/paths";
import { addDays, fromYmd, jpDate, ymd } from "../../lib/dates";
import { deliveryWhen } from "../../store/dates";
import { useOffice } from "../../store/office/OfficeContext";
import { productById, yen } from "../../store/pricing";
import { useShop } from "../../store/ShopContext";
import { islandOf, quoteFor, zoneOf } from "../../store/shipping";
import type { Order } from "../../store/types";
import { useToast } from "../../ui/ToastContext";
import { PrintIcon } from "../Icons";
import { BackLink, Badge, Panel, useNow } from "../kit";
import { initialOf, timeStamp } from "../stats";
import {
  avatar,
  control,
  eyebrow,
  mute,
  num,
  primary,
  quiet,
  secondary,
  selectControl,
  thumb,
} from "../ui";
import { ReturnForm } from "./ReturnForm";
import { Slip } from "./Slip";
import { awaitingPayment, cvsDueOf, shipByOf } from "./shipment";
import { useOrderActions } from "./useOrderActions";

const text = ordersPage.detail;
const events = text.events;
const line = "flex justify-between gap-4 py-1 text-12.5";
const HOUR = 3600000;
const SHIP_HOUR = 16;
const DELIVER_HOUR = 14;
const CVS_PAID_HOURS = 20;

type Event = { id: string; at: string; text: string; memo?: boolean; by: string };

const hashOf = (value: string) =>
  [...value].reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) % 1000003, 7);

const at = (day: string, hour: number) => {
  const date = fromYmd(day);
  date.setHours(hour, 0, 0, 0);
  return date.toISOString();
};

const later = (iso: string, hours: number) =>
  new Date(new Date(iso).getTime() + hours * HOUR).toISOString();

function useTimeline(order: Order, now: Date) {
  const { settings } = useShop();
  const office = useOffice();
  const logs = office.data?.logs.filter((log) => log.no === order.no) ?? [];
  const logged = (kind: string) => logs.some((log) => log.kind === kind);
  const list: Event[] = [
    { id: "placed", at: order.at, text: events.placed, by: text.system },
    { id: "mail", at: later(order.at, 0.02), text: events.mailOrder, by: text.system },
  ];
  if (order.pay === "card")
    list.push({ id: "auth", at: later(order.at, 0.01), text: events.authorized, by: text.system });
  if (order.pay === "cvs")
    list.push({ id: "cvs", at: later(order.at, 0.02), text: events.cvsIssued, by: text.system });
  if (order.pay === "cvs" && order.paid && !logged("paid"))
    list.push({
      id: "paid",
      at: later(order.at, CVS_PAID_HOURS),
      text: events.paid,
      by: text.system,
    });
  if (order.shippedAt && !logged("shipped")) {
    const shipped = at(order.shippedAt, SHIP_HOUR);
    list.push({
      id: "shipped",
      at: shipped,
      text: events.shipped(order.tracking),
      by: text.system,
    });
  }
  if (order.shippedAt) {
    const sent = logs.find((log) => log.kind === "shipped")?.at ?? at(order.shippedAt, SHIP_HOUR);
    list.push({ id: "mailShip", at: later(sent, 0.02), text: events.mailShip, by: text.system });
    if (order.pay === "card" && settings.capture === "ship")
      list.push({ id: "capture", at: later(sent, 0.03), text: events.captured, by: text.system });
  }
  if (order.status === orderStatus.done && order.shippedAt) {
    const days = quoteFor(settings, order.sub, order.addr)?.days ?? 1;
    const delivered = at(ymd(addDays(fromYmd(order.shippedAt), days)), DELIVER_HOUR);
    if (new Date(delivered) <= now)
      list.push({ id: "delivered", at: delivered, text: events.delivered, by: text.system });
  }
  if (order.status === orderStatus.cancelled && !logged("cancelled"))
    list.push({ id: "cancelled", at: later(order.at, 2), text: events.cancelled, by: text.system });
  for (const log of logs)
    list.push({
      id: log.id,
      at: log.at,
      text: log.text,
      memo: log.kind === "memo",
      by: adminPage.staff.name,
    });
  return list.sort((a, b) => b.at.localeCompare(a.at));
}

function Timeline({ order }: { order: Order }) {
  const now = useNow() ?? new Date();
  const actions = useOrderActions();
  const toast = useToast();
  const [memo, setMemo] = useState("");
  const list = useTimeline(order, now);
  return (
    <Panel title={text.timeline}>
      <form
        className="mb-5 grid gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          if (!memo.trim()) return;
          actions.memo(order, memo.trim());
          setMemo("");
          toast(events.memo);
        }}
      >
        <textarea
          className={`${control} h-auto min-h-18 py-2 leading-relaxed`}
          aria-label={text.staffNote}
          placeholder={text.memoPlaceholder}
          value={memo}
          onChange={(event) => setMemo(event.target.value)}
        />
        <button type="submit" className={`${secondary} justify-self-end`} disabled={!memo.trim()}>
          {text.addMemo}
        </button>
      </form>
      <ol className="grid border-l border-line">
        {list.map((event) => (
          <li
            key={event.id}
            className="relative grid gap-0.5 pb-4 pl-5 before:absolute before:top-1.5 before:-left-1 before:size-2 before:rounded-circle before:border before:border-line before:bg-w last:pb-0"
          >
            <span
              className={
                event.memo
                  ? "rounded-tab bg-admin-head px-3 py-2 text-12.5 leading-relaxed whitespace-pre-wrap"
                  : "text-12.5"
              }
            >
              {event.text}
            </span>
            <span className={`${mute} font-en tabular-nums`}>
              {timeStamp(event.at)}　{event.by}
            </span>
          </li>
        ))}
      </ol>
    </Panel>
  );
}

function Fulfillment({ order }: { order: Order }) {
  const { settings } = useShop();
  const actions = useOrderActions();
  const toast = useToast();
  const now = useNow();
  const [tracking, setTracking] = useState(order.tracking);
  const waiting = awaitingPayment(order);
  const open = order.status === orderStatus.received || order.status === orderStatus.preparing;
  const shipBy = shipByOf(settings, order);
  const late = now !== null && shipBy < ymd(now);
  if (order.status === orderStatus.cancelled) return null;
  return (
    <Panel
      title={text.fulfill}
      action={
        open ? late && <Badge tone="sale">{text.late}</Badge> : <StatusPill status={order.status} />
      }
    >
      <dl className="grid grid-cols-detail gap-x-3 gap-y-2.5 text-12.5">
        <dt className="text-mute">{text.carrier}</dt>
        <dd>{text.carrierName}</dd>
        <dt className="text-mute">{open ? text.shipBy : text.shippedAt}</dt>
        <dd className="font-en tabular-nums">
          {jpDate(fromYmd(open ? shipBy : order.shippedAt || shipBy))}
        </dd>
        <dt className="text-mute">{text.delivery}</dt>
        <dd>{deliveryWhen(order.delivery)}</dd>
        {!open && (
          <>
            <dt className="text-mute">{text.tracking}</dt>
            <dd className="font-en tracking-2">{order.tracking || officeCommon.none}</dd>
          </>
        )}
      </dl>
      {open && (
        <form
          className="mt-4 flex flex-wrap items-end gap-2 border-t border-line pt-4"
          onSubmit={(event) => {
            event.preventDefault();
            if (!tracking.trim() || waiting) return;
            actions.ship(order, tracking.trim());
            toast(text.saved(order.no));
          }}
        >
          <label className="grid flex-1 gap-1.5">
            <span className={mute}>{text.tracking}</span>
            <input
              className={`${control} font-en`}
              value={tracking}
              placeholder={text.trackingPlaceholder}
              inputMode="numeric"
              onChange={(event) => setTracking(event.target.value)}
            />
          </label>
          <button type="submit" className={primary} disabled={waiting || !tracking.trim()}>
            {text.shipNow}
          </button>
          {waiting && <p className={`${mute} basis-full`}>{text.waitPayment}</p>}
        </form>
      )}
    </Panel>
  );
}

function Payment({ order }: { order: Order }) {
  const { settings } = useShop();
  const office = useOffice();
  const actions = useOrderActions();
  const toast = useToast();
  const zone = zoneOf(settings, order.addr.pref);
  const island = islandOf(order.addr.zip);
  const rate = office.data?.tax.rate ?? 10;
  const tax = Math.floor((order.total * rate) / (100 + rate));
  const hash = hashOf(order.no);
  const brand = settings.brands[hash % settings.brands.length] ?? "VISA";
  const last4 = String(hash % 10000).padStart(4, "0");
  const shipped = order.status === orderStatus.shipped || order.status === orderStatus.done;
  const state =
    order.pay === "card"
      ? shipped || settings.capture === "order"
        ? text.payState.card.captured
        : text.payState.card.paid
      : order.paid
        ? text.payState[order.pay].paid
        : text.payState[order.pay].waiting;
  const tone = order.pay === "card" || order.paid ? "ok" : "warn";
  return (
    <Panel title={text.summary}>
      <p className={line}>
        <span className="text-mute">{text.sub}</span>
        <span className={num}>{yen(order.sub)}</span>
      </p>
      {order.discount > 0 && (
        <p className={`${line} text-sale`}>
          <span>{text.discount(order.coupon)}</span>
          <span className={num}>−{yen(order.discount)}</span>
        </p>
      )}
      <p className={line}>
        <span className="text-mute">
          {text.ship}
          {zone && (
            <small className="ml-1.5 text-11">{adminPage.detail.shipZone(zone.name, island)}</small>
          )}
        </span>
        <span className={num}>{order.ship ? yen(order.ship) : text.free}</span>
      </p>
      {order.cod > 0 && (
        <p className={line}>
          <span className="text-mute">{text.cod}</span>
          <span className={num}>{yen(order.cod)}</span>
        </p>
      )}
      {order.gift > 0 && (
        <p className={line}>
          <span className="text-mute">{text.wrap}</span>
          <span className={num}>{yen(order.gift)}</span>
        </p>
      )}
      <p className={`${line} mt-2 border-t border-line pt-3 text-14`}>
        <span>{text.total}</span>
        <b className={`${num} font-medium`}>{yen(order.total)}</b>
      </p>
      <p className={`${mute} text-right font-en`}>{text.tax(yen(tax))}</p>
      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-line pt-4 text-12.5">
        <span className="text-mute">{text.payment}</span>
        <span>{adminPage.orders.payNames[order.pay]}</span>
        {order.pay === "card" && (
          <span className={`${mute} font-en`}>{text.cardInfo(brand, last4)}</span>
        )}
        <Badge tone={tone}>{state}</Badge>
        {order.pay === "cvs" && !order.paid && (
          <>
            <span className={`${mute} font-en`}>
              {text.cvsDue(jpDate(fromYmd(cvsDueOf(settings, order))))}
            </span>
            <button
              type="button"
              className={`${secondary} ml-auto h-8 px-3`}
              onClick={() => {
                actions.markPaid(order);
                toast(text.paidDone);
              }}
            >
              {text.markPaid}
            </button>
          </>
        )}
      </div>
    </Panel>
  );
}

function Manage({ order }: { order: Order }) {
  const actions = useOrderActions();
  const toast = useToast();
  const [status, setStatus] = useState(order.status);
  return (
    <Panel title={text.status}>
      <div className="flex gap-2">
        <select
          className={`${selectControl} flex-1`}
          aria-label={text.status}
          value={status}
          onChange={(event) => setStatus(event.target.value)}
        >
          {orderStatuses.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <button
          type="button"
          className={primary}
          disabled={status === order.status}
          onClick={() => {
            actions.setStatus(order, status);
            toast(text.saved(order.no));
          }}
        >
          {text.save}
        </button>
      </div>
    </Panel>
  );
}

function Customer({ order }: { order: Order }) {
  const { users, orders } = useShop();
  const office = useOffice();
  const member = users[order.email];
  const count = orders.all.filter(
    (item) => item.email === order.email && item.status !== orderStatus.cancelled,
  ).length;
  const tags = office.data?.notes[order.email]?.tags ?? [];
  const a = order.addr;
  return (
    <Panel title={text.customer}>
      <p className="flex items-center gap-3">
        <i className={avatar}>{initialOf(order.name)}</i>
        <span className="grid">
          {member ? (
            <Link
              className="text-13 underline-offset-4 hover:underline"
              to={paths.admin("customers", "detail", `email=${encodeURIComponent(order.email)}`)}
            >
              {order.name}
            </Link>
          ) : (
            <span className="text-13">{order.name}</span>
          )}
          <span className={mute}>
            {member ? text.member : text.guest}　{text.orders(count)}
          </span>
        </span>
      </p>
      {tags.length > 0 && (
        <p className="mt-3 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </p>
      )}
      <h3 className={`${eyebrow} mt-5 mb-2`}>{text.contact}</h3>
      <p className="grid gap-0.5 text-12.5">
        <span className="font-en break-all">{order.email}</span>
        <span className="font-en">{a.tel}</span>
      </p>
      <h3 className={`${eyebrow} mt-5 mb-2`}>{text.address}</h3>
      <p className="text-12.5 leading-cozy">
        {a.name}
        <br />〒{a.zip}
        <br />
        {a.pref}
        {a.addr1}
        {a.addr2 && (
          <>
            <br />
            {a.addr2}
          </>
        )}
      </p>
      {order.giftWrap && <p className={`${mute} mt-2`}>{text.gift}</p>}
      <h3 className={`${eyebrow} mt-5 mb-2`}>{text.billing}</h3>
      <p className={mute}>{text.sameAsShipping}</p>
    </Panel>
  );
}

function Items({ order }: { order: Order }) {
  const office = useOffice();
  const count = order.items.reduce((sum, item) => sum + item.qty, 0);
  return (
    <Panel title={text.items(count)}>
      <ul className="grid gap-4">
        {order.items.map((item) => {
          const product = productById[item.id];
          const variant =
            product?.variants.find((v) => v.color === item.color) ?? product?.variants[0];
          const code = office.data?.products[item.id]?.code ?? item.id;
          return (
            <li
              key={`${item.id}|${item.color}|${item.size}`}
              className="grid grid-cols-line items-center gap-3 text-12.5"
            >
              {variant ? <Img className={thumb} image={image(variant.images[0])} /> : <span />}
              <span className="grid gap-0.5">
                <Link
                  className="font-en text-12.5 tracking-2 underline-offset-4 hover:underline"
                  to={paths.admin("products", "edit", `id=${item.id}`)}
                >
                  {product?.name ?? item.id}
                </Link>
                <span className={mute}>
                  {item.color}　{item.size}
                </span>
                <span className={`${mute} font-en`}>
                  {text.sku(`${code}-${colorCodes[item.color] ?? "XX"}-${item.size}`)}
                </span>
              </span>
              <span className="grid justify-items-end gap-0.5">
                <span className={`${mute} font-en tabular-nums`}>
                  {text.unit(yen(item.price), item.qty)}
                </span>
                <span className={num}>{yen(item.price * item.qty)}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}

export function OrderDetail() {
  const [params] = useSearchParams();
  const { orders } = useShop();
  const actions = useOrderActions();
  const toast = useToast();
  const [slip, setSlip] = useState(false);
  const [returning, setReturning] = useState(false);
  const order = orders.all.find((item) => item.no === params.get("no"));
  if (!order)
    return (
      <>
        <BackLink to={paths.admin("orders")} label={text.back} />
        <p className={`${mute} py-10`}>{text.notFound}</p>
      </>
    );
  const cancellable =
    order.status === orderStatus.received || order.status === orderStatus.preparing;
  const returnable = order.status === orderStatus.shipped || order.status === orderStatus.done;
  return (
    <div>
      <div className="print:hidden">
        <BackLink to={paths.admin("orders")} label={text.back} />
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div className="grid gap-1.5">
            <h2 className="font-en text-22 font-light tracking-2">{order.no}</h2>
            <p className="flex flex-wrap items-center gap-2.5">
              <StatusPill status={order.status} />
              {awaitingPayment(order) && <Badge tone="warn">{ordersPage.list.waiting}</Badge>}
              <span className={`${mute} font-en`}>{text.placed(timeStamp(order.at))}</span>
              <span className={mute}>{text.channel[order.channel]}</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={secondary} onClick={() => setSlip(true)}>
              <PrintIcon className="size-3.5" />
              {text.print}
            </button>
            {returnable && (
              <button type="button" className={secondary} onClick={() => setReturning(true)}>
                {text.returnStart}
              </button>
            )}
            {cancellable && (
              <button
                type="button"
                className={`${quiet} px-2 text-sale hover:text-sale`}
                onClick={() => {
                  if (!window.confirm(text.cancelConfirm)) return;
                  actions.setStatus(order, orderStatus.cancelled);
                  toast(text.cancelled(order.no));
                }}
              >
                {text.cancel}
              </button>
            )}
          </div>
        </div>
        <div className="grid grid-cols-page items-start gap-4 max-md:grid-cols-one">
          <div className="grid grid-cols-one gap-4">
            <Items order={order} />
            <Fulfillment key={`${order.status}-${order.tracking}`} order={order} />
            <Payment order={order} />
            <Timeline order={order} />
          </div>
          <div className="grid grid-cols-one gap-4">
            <Manage key={order.status} order={order} />
            <Customer order={order} />
          </div>
        </div>
      </div>
      <Slip order={order} open={slip} onClose={() => setSlip(false)} />
      <ReturnForm order={order} open={returning} onClose={() => setReturning(false)} />
    </div>
  );
}
