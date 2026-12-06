import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import { adminPage } from "../../content/admin";
import { checkoutPage } from "../../content/checkout";
import { ordersPage } from "../../content/office/orders";
import { paths } from "../../content/paths";
import { fromYmd, shortDateWithDay, ymd } from "../../lib/dates";
import { useShop } from "../../store/ShopContext";
import { islandOf } from "../../store/shipping";
import type { Order } from "../../store/types";
import { useToast } from "../../ui/ToastContext";
import { DownloadIcon, PrintIcon } from "../Icons";
import { Badge, download, Lead, Panel, Tabs, useNow } from "../kit";
import { newestFirst, ordersCsv } from "../stats";
import {
  above,
  card,
  check,
  control,
  empty,
  mute,
  primary,
  row,
  rowLink,
  secondary,
  tableBase,
  tableWrap,
  td,
  th,
} from "../ui";
import { Slip } from "./Slip";
import { awaitingPayment, readyToShip, shipByOf } from "./shipment";
import { useOrderActions } from "./useOrderActions";

const text = ordersPage.shipping;
const c = text.columns;
const none = checkoutPage.delivery.none;

const slash = (day: string) => day.replace(/-/g, "/");

const b2Row = (order: Order, shipBy: string) => [
  order.no,
  order.pay === "cod" ? text.slipKind.cod : text.slipKind.other,
  slash(shipBy),
  order.delivery.date === none ? "" : slash(order.delivery.date),
  text.timeCodes[order.delivery.time] ?? "",
  order.addr.tel,
  order.addr.zip,
  `${order.addr.pref}${order.addr.addr1}`,
  order.addr.addr2,
  order.addr.name,
  text.itemName,
  order.pay === "cod" ? order.total : "",
];

export function Shipping() {
  const { orders, settings } = useShop();
  const actions = useOrderActions();
  const toast = useToast();
  const now = useNow();
  const today = now ? ymd(now) : "";
  const [params] = useSearchParams();
  const [tab, setTab] = useState(
    () => text.tabs.find((item) => item.id === params.get("tab"))?.id ?? text.tabs[0].id,
  );
  const [picked, setPicked] = useState<string[]>([]);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [paste, setPaste] = useState("");
  const [slip, setSlip] = useState(false);

  const lists: Record<string, Order[]> = {
    ready: orders.all.filter(readyToShip),
    waiting: orders.all.filter(awaitingPayment),
    today: orders.all.filter((order) => order.shippedAt === today),
  };
  const shipBy = (order: Order) => shipByOf(settings, order);
  const rows = [...(lists[tab] ?? [])].sort(
    (a, b) => shipBy(a).localeCompare(shipBy(b)) || a.at.localeCompare(b.at),
  );
  const allPicked = rows.length > 0 && rows.every((order) => picked.includes(order.no));
  const target = picked.length ? rows.filter((order) => picked.includes(order.no)) : rows;
  const trackingOf = (order: Order) => drafts[order.no] ?? order.tracking;
  const shippable = lists.ready.filter((order) => trackingOf(order).trim());

  const toggle = (no: string) =>
    setPicked((list) => (list.includes(no) ? list.filter((item) => item !== no) : [...list, no]));

  const shipAll = () => {
    for (const order of shippable) actions.ship(order, trackingOf(order).trim());
    toast(text.shipped(shippable.length));
    setDrafts({});
    setPicked([]);
  };

  const importPaste = () => {
    const found: Record<string, string> = {};
    for (const line of paste.split("\n")) {
      const [no, tracking] = line.split(",").map((cell) => cell.replace(/"/g, "").trim());
      if (no && tracking && lists.ready.some((order) => order.no === no)) found[no] = tracking;
    }
    const count = Object.keys(found).length;
    setDrafts((current) => ({ ...current, ...found }));
    toast(count ? text.imported(count) : text.importNone);
    if (count) setPaste("");
  };

  return (
    <>
      <div className="print:hidden">
        <Lead>{text.lead}</Lead>
        <section className={card}>
          <div className="px-5 pt-3">
            <Tabs
              items={text.tabs.map((item) => ({ ...item, count: lists[item.id]?.length ?? 0 }))}
              value={tab}
              label={adminPage.orders.tabsLabel}
              onChange={(id) => {
                setTab(id);
                setPicked([]);
              }}
            />
            <div className="flex flex-wrap items-center gap-2 py-3.5">
              {picked.length > 0 && (
                <b className="mr-2 text-12 font-medium">{text.selected(picked.length)}</b>
              )}
              <button
                type="button"
                className={secondary}
                disabled={!target.length}
                onClick={() =>
                  download(
                    text.csvName,
                    ordersCsv(
                      text.csvHead,
                      target.map((order) => b2Row(order, shipBy(order))),
                    ),
                  )
                }
              >
                <DownloadIcon className="size-3.5" />
                {text.exportB2}
              </button>
              <button
                type="button"
                className={secondary}
                disabled={!target.length}
                onClick={() => setSlip(true)}
              >
                <PrintIcon className="size-3.5" />
                {text.printSlips}
              </button>
              {tab === "ready" && (
                <button
                  type="button"
                  className={`${primary} ml-auto max-md:ml-0`}
                  disabled={!shippable.length}
                  onClick={shipAll}
                >
                  {text.ship}
                </button>
              )}
            </div>
          </div>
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
                      onChange={() => setPicked(allPicked ? [] : rows.map((order) => order.no))}
                    />
                  </th>
                  <th className={th}>{c.no}</th>
                  <th className={th}>{c.name}</th>
                  <th className={th}>{c.area}</th>
                  <th className={th}>{c.shipBy}</th>
                  <th className={th}>{c.delivery}</th>
                  <th className={th}>{c.items}</th>
                  <th className={th}>{c.pay}</th>
                  <th className={th}>{c.tracking}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((order) => {
                  const day = shipBy(order);
                  const island = islandOf(order.addr.zip);
                  const units = order.items.reduce((sum, item) => sum + item.qty, 0);
                  return (
                    <tr key={order.no} className={row}>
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
                      <td className={`${td} whitespace-nowrap`}>{order.addr.name}</td>
                      <td className={`${td} whitespace-nowrap`}>
                        {order.addr.pref}
                        {island && <span className={`${mute} block`}>{island}</span>}
                      </td>
                      <td className={`${td} whitespace-nowrap`}>
                        <span className="flex items-center gap-2 font-en tabular-nums">
                          {shortDateWithDay(fromYmd(tab === "today" ? order.shippedAt : day))}
                          {tab === "ready" && today && day < today && (
                            <Badge tone="sale">{text.late}</Badge>
                          )}
                          {tab === "ready" && day === today && (
                            <Badge tone="info">{text.today}</Badge>
                          )}
                        </span>
                      </td>
                      <td className={`${td} whitespace-nowrap text-mute`}>
                        {order.delivery.date === none
                          ? none
                          : shortDateWithDay(fromYmd(order.delivery.date))}
                        {order.delivery.time !== none && (
                          <span className="block">{order.delivery.time}</span>
                        )}
                      </td>
                      <td className={`${td} font-en tabular-nums`}>{text.units(units)}</td>
                      <td className={`${td} whitespace-nowrap text-mute`}>
                        {adminPage.payShort[order.pay]}
                      </td>
                      <td className={td}>
                        {tab === "ready" ? (
                          <input
                            className={`${control} ${above} h-8 w-36 font-en`}
                            aria-label={`${order.no} ${c.tracking}`}
                            placeholder={ordersPage.detail.trackingPlaceholder}
                            value={trackingOf(order)}
                            onChange={(event) =>
                              setDrafts((current) => ({
                                ...current,
                                [order.no]: event.target.value,
                              }))
                            }
                          />
                        ) : (
                          <span className="font-en text-mute">{order.tracking}</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {rows.length === 0 && <p className={empty}>{text.empty}</p>}
          </div>
        </section>
        {tab === "ready" && (
          <Panel className="mt-4" title={text.importTitle}>
            <p className={`${mute} mb-3 leading-relaxed`}>{text.importHint}</p>
            <textarea
              className={`${control} h-auto min-h-24 w-full py-2 font-en leading-relaxed`}
              aria-label={text.importTitle}
              placeholder={newestFirst(lists.ready)
                .slice(0, 2)
                .map((order) => `${order.no},${ordersPage.detail.trackingPlaceholder}`)
                .join("\n")}
              value={paste}
              onChange={(event) => setPaste(event.target.value)}
            />
            <div className="mt-3 flex justify-end">
              <button
                type="button"
                className={secondary}
                disabled={!paste.trim()}
                onClick={importPaste}
              >
                {text.importButton}
              </button>
            </div>
          </Panel>
        )}
      </div>
      <Slip orders={target} open={slip} onClose={() => setSlip(false)} />
    </>
  );
}
