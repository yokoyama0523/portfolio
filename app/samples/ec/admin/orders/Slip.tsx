import { ordersPage } from "../../content/office/orders";
import { longDate } from "../../store/dates";
import { useOffice } from "../../store/office/OfficeContext";
import { productById, yen } from "../../store/pricing";
import type { Order } from "../../store/types";
import { PrintIcon } from "../Icons";
import { Dialog } from "../kit";
import { num, primary, secondary } from "../ui";

const text = ordersPage.slip;
const detail = ordersPage.detail;
const cell = "border-b border-line px-2 py-2.5 text-left";
const cellRight = `${cell} text-right font-en tabular-nums`;
const sumRow = "flex justify-between gap-6 py-0.75";

type Props = { orders?: Order[]; order?: Order; open: boolean; onClose: () => void };

function Sheet({ order }: { order: Order }) {
  const office = useOffice();
  const profile = office.data?.profile ?? {};
  const rate = office.data?.tax.rate ?? 10;
  const tax = Math.floor((order.total * rate) / (100 + rate));
  return (
    <article className="break-after-page px-10 py-9 text-12 leading-relaxed text-ink max-md:px-5 print:px-0 last:break-after-auto">
      <header className="flex items-start justify-between gap-6 border-b border-ink pb-5">
        <div>
          <h2 className="text-18 font-medium tracking-10">{text.title}</h2>
          <p className="mt-4 text-14">{text.to(order.name)}</p>
        </div>
        <div className="text-right">
          <p className="font-display text-22 tracking-20 opsz-28">{profile.storeName}</p>
          <p className="mt-1.5 text-11 text-mute">
            {profile.company}
            <br />〒{profile.zip} {profile.address}
            <br />
            {profile.tel}　{profile.email}
          </p>
        </div>
      </header>
      <p className="mt-5">{text.lead}</p>
      <dl className="mt-4 grid grid-cols-detail gap-y-1">
        <dt className="text-mute">{text.no}</dt>
        <dd className="font-en">{order.no}</dd>
        <dt className="text-mute">{text.date}</dt>
        <dd>{longDate(new Date(order.at))}</dd>
      </dl>
      <table className="mt-5 w-full border-collapse">
        <thead>
          <tr className="text-11 text-mute">
            <th className={`${cell} font-normal`}>{text.columns.item}</th>
            <th className={`${cell} font-normal`}>{text.columns.option}</th>
            <th className={`${cellRight} font-normal`}>{text.columns.qty}</th>
            <th className={`${cellRight} font-normal`}>{text.columns.price}</th>
            <th className={`${cellRight} font-normal`}>{text.columns.amount}</th>
          </tr>
        </thead>
        <tbody>
          {order.items.map((item) => (
            <tr key={`${item.id}|${item.color}|${item.size}`}>
              <td className={`${cell} font-en`}>{productById[item.id]?.name ?? item.id}</td>
              <td className={cell}>
                {item.color}　{item.size}
              </td>
              <td className={cellRight}>{item.qty}</td>
              <td className={cellRight}>{yen(item.price)}</td>
              <td className={cellRight}>{yen(item.price * item.qty)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-4 ml-auto grid w-64 max-w-full">
        <p className={sumRow}>
          <span className="text-mute">{detail.sub}</span>
          <span className={num}>{yen(order.sub)}</span>
        </p>
        {order.discount > 0 && (
          <p className={sumRow}>
            <span className="text-mute">{detail.discount(order.coupon)}</span>
            <span className={num}>−{yen(order.discount)}</span>
          </p>
        )}
        <p className={sumRow}>
          <span className="text-mute">{detail.ship}</span>
          <span className={num}>{order.ship ? yen(order.ship) : detail.free}</span>
        </p>
        {order.cod > 0 && (
          <p className={sumRow}>
            <span className="text-mute">{detail.cod}</span>
            <span className={num}>{yen(order.cod)}</span>
          </p>
        )}
        {order.gift > 0 && (
          <p className={sumRow}>
            <span className="text-mute">{detail.wrap}</span>
            <span className={num}>{yen(order.gift)}</span>
          </p>
        )}
        <p className={`${sumRow} mt-1.5 border-t border-ink pt-2 text-14`}>
          <span>{detail.total}</span>
          <b className={`${num} font-medium`}>{yen(order.total)}</b>
        </p>
        <p className="text-right text-11 text-mute">{detail.tax(yen(tax))}</p>
      </div>
      <p className="mt-8 border-t border-line pt-4 text-11 text-mute">{text.note}</p>
    </article>
  );
}

export function Slip({ order, orders, open, onClose }: Props) {
  const list = orders ?? (order ? [order] : []);
  return (
    <Dialog open={open} title={text.title} onClose={onClose} wide>
      <div className="flex justify-end gap-2 border-b border-line px-5 py-3 print:hidden">
        <button type="button" className={secondary} onClick={onClose}>
          {text.close}
        </button>
        <button type="button" className={primary} onClick={() => window.print()}>
          <PrintIcon className="size-3.5" />
          {text.print}
        </button>
      </div>
      <div className="max-h-modal overflow-auto print:max-h-none print:overflow-visible">
        {list.map((item) => (
          <Sheet key={item.no} order={item} />
        ))}
      </div>
    </Dialog>
  );
}
