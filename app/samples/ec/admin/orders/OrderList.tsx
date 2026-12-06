import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import { image } from "../../assets";
import { Img } from "../../components/Img";
import { StatusPill } from "../../components/StatusPill";
import { adminPage } from "../../content/admin";
import { ordersPage } from "../../content/office/orders";
import { orderStatus, orderStatuses, statusKey } from "../../content/orderStatus";
import { paths } from "../../content/paths";
import { productById, yen } from "../../store/pricing";
import { useShop } from "../../store/ShopContext";
import type { Order, Payment } from "../../store/types";
import { SearchIcon } from "../../ui/Icons";
import { useToast } from "../../ui/ToastContext";
import { DownloadIcon, PlusIcon } from "../Icons";
import { Badge, download, Pager, pageOf, Tabs } from "../kit";
import { initialOf, newestFirst, ordersCsv, timeStamp } from "../stats";
import {
  above,
  avatar,
  card,
  check,
  control,
  empty,
  mute,
  primary,
  quiet,
  row,
  rowLink,
  secondary,
  selectControl,
  tableBase,
  tableWrap,
  td,
  tdRight,
  th,
  thRight,
  thumb,
  toolbar,
} from "../ui";
import { awaitingPayment } from "./shipment";
import { useOrderActions } from "./useOrderActions";

const text = adminPage.orders;
const c = text.columns;
const payments = Object.keys(text.payNames) as Payment[];
const SHOWN_THUMBS = 3;
const extra = ordersPage.list;

const csvRow = (order: Order) => [
  order.no,
  order.at,
  order.name,
  order.email,
  order.total,
  adminPage.payShort[order.pay],
  order.status,
  order.tracking,
  order.items
    .map(
      (item) => `${productById[item.id]?.name ?? item.id} ${item.color} ${item.size}×${item.qty}`,
    )
    .join("; "),
];

const statusOf = (key: string | null) =>
  orderStatuses.find((status) => statusKey(status) === key) ?? "";

function Thumbs({ order }: { order: Order }) {
  const shown = order.items.slice(0, SHOWN_THUMBS);
  const rest = order.items.length - shown.length;
  return (
    <span className="flex items-center gap-1">
      {shown.map((item) => {
        const product = productById[item.id];
        const variant =
          product?.variants.find((v) => v.color === item.color) ?? product?.variants[0];
        return variant ? (
          <Img
            key={`${item.id}|${item.color}|${item.size}`}
            className={`w-6.5 ${thumb}`}
            image={image(variant.images[0])}
          />
        ) : null;
      })}
      {rest > 0 && <span className={`${mute} ml-1 font-en`}>{text.more(rest)}</span>}
    </span>
  );
}

export function OrderList() {
  const { orders } = useShop();
  const toast = useToast();
  const actions = useOrderActions();
  const [params] = useSearchParams();
  const [status, setTab] = useState(() => statusOf(params.get("status")));
  const [pay, setPay] = useState(() => params.get("pay") ?? "");
  const [channel, setChannel] = useState("");
  const [query, setQuery] = useState(() => params.get("q") ?? "");
  const [page, setPage] = useState(1);
  const [picked, setPicked] = useState<string[]>([]);

  const keyword = query.trim().toLowerCase();
  const matched = newestFirst(orders.all).filter(
    (order) =>
      (!pay || order.pay === pay) &&
      (!channel || order.channel === channel) &&
      (!keyword ||
        `${order.no}${order.name}${order.email}${order.coupon}`.toLowerCase().includes(keyword)),
  );
  const shown = matched.filter((order) => !status || order.status === status);
  const view = pageOf(shown, page, text.perPage);
  const allPicked = view.rows.length > 0 && view.rows.every((order) => picked.includes(order.no));

  const reset = () => {
    setPage(1);
    setPicked([]);
  };
  const toggle = (no: string) =>
    setPicked((list) => (list.includes(no) ? list.filter((item) => item !== no) : [...list, no]));
  const bulk = (next: string) => {
    for (const order of orders.all.filter((item) => picked.includes(item.no)))
      actions.setStatus(order, next);
    toast(text.bulkDone(picked.length, next));
    setPicked([]);
  };

  const tabList = [
    { id: "", label: text.all, count: matched.length },
    ...orderStatuses.map((value) => ({
      id: value,
      label: value,
      count: matched.filter((order) => order.status === value).length,
    })),
  ];

  return (
    <>
      <div className="mb-4 flex justify-end gap-2">
        <button
          type="button"
          className={secondary}
          onClick={() => download(text.csvName, ordersCsv(text.csvHead, shown.map(csvRow)))}
        >
          <DownloadIcon className="size-3.5" />
          {text.csv}
        </button>
        <Link className={primary} to={paths.admin("orders", "new")}>
          <PlusIcon className="size-3.5" />
          {extra.create}
        </Link>
      </div>
      <section className={card}>
        <div className="px-5 pt-3">
          <Tabs
            items={tabList}
            value={status}
            label={text.tabsLabel}
            onChange={(id) => {
              setTab(id);
              reset();
            }}
          />
          <div className={toolbar}>
            <label className="relative flex-1 max-md:basis-full">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-mute" />
              <input
                className={`${control} w-full pl-8.5`}
                type="search"
                placeholder={text.search}
                aria-label={text.search}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  reset();
                }}
              />
            </label>
            <select
              className={selectControl}
              aria-label={text.allPayments}
              value={pay}
              onChange={(event) => {
                setPay(event.target.value);
                reset();
              }}
            >
              <option value="">{text.allPayments}</option>
              {payments.map((item) => (
                <option key={item} value={item}>
                  {text.payNames[item]}
                </option>
              ))}
            </select>
            <select
              className={selectControl}
              aria-label={extra.channels[""]}
              value={channel}
              onChange={(event) => {
                setChannel(event.target.value);
                reset();
              }}
            >
              {Object.entries(extra.channels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {picked.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 border-t border-line bg-admin-head px-5 py-2.5">
            <b className="mr-2 text-12 font-medium">{text.selected(picked.length)}</b>
            <span className={mute}>{text.bulkLabel}</span>
            {[orderStatus.preparing, orderStatus.done].map((next) => (
              <button
                key={next}
                type="button"
                className={`${secondary} h-8 px-3`}
                onClick={() => bulk(next)}
              >
                {next}
              </button>
            ))}
            <button type="button" className={`${quiet} ml-auto`} onClick={() => setPicked([])}>
              {text.clear}
            </button>
          </div>
        )}

        <div className={tableWrap}>
          <table className={tableBase}>
            <thead>
              <tr>
                <th className={`${th} w-10 pr-0`}>
                  <input
                    className={check}
                    type="checkbox"
                    aria-label={text.selectAll}
                    checked={allPicked}
                    onChange={() => setPicked(allPicked ? [] : view.rows.map((order) => order.no))}
                  />
                </th>
                <th className={th}>{c.no}</th>
                <th className={th}>{c.at}</th>
                <th className={th}>{c.customer}</th>
                <th className={th}>{c.items}</th>
                <th className={thRight}>{c.total}</th>
                <th className={th}>{c.pay}</th>
                <th className={th}>{c.status}</th>
              </tr>
            </thead>
            <tbody>
              {view.rows.map((order) => (
                <tr
                  key={order.no}
                  className={`${row} ${picked.includes(order.no) ? "bg-admin-row" : ""}`}
                >
                  <td className={`${td} pr-0`}>
                    <input
                      className={`${check} ${above}`}
                      type="checkbox"
                      aria-label={text.select(order.no)}
                      checked={picked.includes(order.no)}
                      onChange={() => toggle(order.no)}
                    />
                  </td>
                  <td className={td}>
                    <Link
                      className={rowLink}
                      to={paths.admin("orders", "detail", `no=${order.no}`)}
                    >
                      {order.no}
                    </Link>
                  </td>
                  <td className={`${td} font-en whitespace-nowrap text-mute tabular-nums`}>
                    {timeStamp(order.at)}
                  </td>
                  <td className={td}>
                    <span className="flex items-center gap-2.5 whitespace-nowrap">
                      <i className={avatar}>{initialOf(order.name)}</i>
                      {order.name}
                    </span>
                  </td>
                  <td className={td}>
                    <Thumbs order={order} />
                  </td>
                  <td className={tdRight}>
                    {yen(order.total)}
                    {order.coupon && (
                      <span className={`${mute} block font-en text-10.5`}>{order.coupon}</span>
                    )}
                  </td>
                  <td className={`${td} whitespace-nowrap text-mute`}>
                    <span className="flex items-center gap-2">
                      {adminPage.payShort[order.pay]}
                      {awaitingPayment(order) && <Badge tone="warn">{extra.waiting}</Badge>}
                    </span>
                  </td>
                  <td className={td}>
                    <StatusPill status={order.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {shown.length === 0 && <p className={empty}>{text.empty}</p>}
        </div>
        <Pager
          total={shown.length}
          start={view.start}
          shown={view.rows.length}
          current={view.current}
          pages={view.pages}
          onPage={setPage}
        />
      </section>
    </>
  );
}
