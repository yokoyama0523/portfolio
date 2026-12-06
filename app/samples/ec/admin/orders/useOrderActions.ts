import { ordersPage } from "../../content/office/orders";
import { orderStatus } from "../../content/orderStatus";
import { ymd } from "../../lib/dates";
import { useOffice } from "../../store/office/OfficeContext";
import { useShop } from "../../store/ShopContext";
import type { Order } from "../../store/types";

const events = ordersPage.detail.events;

export function useOrderActions() {
  const { orders } = useShop();
  const office = useOffice();
  const ship = (order: Order, tracking: string) => {
    orders.update(order.no, {
      status: orderStatus.shipped,
      tracking,
      shippedAt: ymd(new Date()),
      paid: order.pay === "card" ? true : order.paid,
    });
    office.log(order.no, "shipped", events.shipped(tracking));
  };
  const setStatus = (order: Order, next: string) => {
    if (next === order.status) return;
    if (next === orderStatus.cancelled) {
      orders.cancel(order.no);
      office.log(order.no, "cancelled", events.cancelled);
      return;
    }
    orders.update(order.no, {
      status: next,
      ...(next === orderStatus.shipped && !order.shippedAt ? { shippedAt: ymd(new Date()) } : {}),
      ...(next === orderStatus.done && order.pay !== "cvs" ? { paid: true } : {}),
    });
    office.log(order.no, "status", events.status(order.status, next));
  };
  const setTracking = (order: Order, tracking: string) => {
    if (tracking === order.tracking) return;
    orders.update(order.no, { tracking });
    office.log(order.no, "tracking", events.tracking(tracking));
  };
  const markPaid = (order: Order) => {
    orders.update(order.no, { paid: true });
    office.log(order.no, "paid", events.paid);
  };
  const memo = (order: Order, text: string) => office.log(order.no, "memo", text);
  return { ship, setStatus, setTracking, markPaid, memo };
}
