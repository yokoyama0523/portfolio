import { adminPage } from "../../content/admin";
import { ordersPage } from "../../content/office/orders";
import { orderStatus } from "../../content/orderStatus";
import { addDays, fromYmd, ymd } from "../../lib/dates";
import { useOffice } from "../../store/office/OfficeContext";
import { useShop } from "../../store/ShopContext";
import { quoteFor } from "../../store/shipping";
import type { Order } from "../../store/types";

const text = ordersPage.detail;
const events = text.events;
const HOUR = 3600000;
const SHIP_HOUR = 16;
const DELIVER_HOUR = 14;
const CVS_PAID_HOURS = 20;

export type TimelineEvent = { id: string; at: string; text: string; memo: boolean; by: string };

const at = (day: string, hour: number) => {
  const date = fromYmd(day);
  date.setHours(hour, 0, 0, 0);
  return date.toISOString();
};

const later = (iso: string, hours: number) =>
  new Date(new Date(iso).getTime() + hours * HOUR).toISOString();

const system = (id: string, when: string, label: string): TimelineEvent => ({
  id,
  at: when,
  text: label,
  memo: false,
  by: text.system,
});

export function useTimeline(order: Order, now: Date) {
  const { settings } = useShop();
  const office = useOffice();
  const logs = office.data?.logs.filter((log) => log.no === order.no) ?? [];
  const logged = (kind: string) => logs.some((log) => log.kind === kind);
  const list = [
    system("placed", order.at, events.placed),
    system("mail", later(order.at, 0.02), events.mailOrder),
  ];
  if (order.pay === "card") list.push(system("auth", later(order.at, 0.01), events.authorized));
  if (order.pay === "cvs") list.push(system("cvs", later(order.at, 0.02), events.cvsIssued));
  if (order.pay === "cvs" && order.paid && !logged("paid"))
    list.push(system("paid", later(order.at, CVS_PAID_HOURS), events.paid));
  if (order.shippedAt && !logged("shipped"))
    list.push(system("shipped", at(order.shippedAt, SHIP_HOUR), events.shipped(order.tracking)));
  if (order.shippedAt) {
    const sent = logs.find((log) => log.kind === "shipped")?.at ?? at(order.shippedAt, SHIP_HOUR);
    list.push(system("mailShip", later(sent, 0.02), events.mailShip));
    if (order.pay === "card" && settings.capture === "ship")
      list.push(system("capture", later(sent, 0.03), events.captured));
  }
  if (order.status === orderStatus.done && order.shippedAt) {
    const days = quoteFor(settings, order.sub, order.addr)?.days ?? 1;
    const delivered = at(ymd(addDays(fromYmd(order.shippedAt), days)), DELIVER_HOUR);
    if (new Date(delivered) <= now) list.push(system("delivered", delivered, events.delivered));
  }
  if (order.status === orderStatus.cancelled && !logged("cancelled"))
    list.push(system("cancelled", later(order.at, 2), events.cancelled));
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
