import { checkoutPage } from "../../content/checkout";
import { ordersPage } from "../../content/office/orders";
import { download } from "../../lib/download";
import { useShop } from "../../store/ShopContext";
import type { Order } from "../../store/types";
import { ordersCsv } from "../stats";
import { awaitingPayment, readyToShip, shipByOf } from "./shipment";

const text = ordersPage.shipping;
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

export function useShipping(today: string) {
  const { orders, settings } = useShop();
  const shipBy = (order: Order) => shipByOf(settings, order);
  const byShipDay = (list: Order[]) =>
    [...list].sort((a, b) => shipBy(a).localeCompare(shipBy(b)) || a.at.localeCompare(b.at));
  const lists: Record<string, Order[]> = {
    ready: byShipDay(orders.all.filter(readyToShip)),
    waiting: byShipDay(orders.all.filter(awaitingPayment)),
    today: byShipDay(orders.all.filter((order) => order.shippedAt === today)),
  };

  const exportB2 = (list: Order[]) =>
    download(
      text.csvName,
      ordersCsv(
        text.csvHead,
        list.map((order) => b2Row(order, shipBy(order))),
      ),
    );

  const parseTracking = (paste: string) => {
    const found: Record<string, string> = {};
    for (const line of paste.split("\n")) {
      const [no, tracking] = line.split(",").map((cell) => cell.replace(/"/g, "").trim());
      if (no && tracking && lists.ready.some((order) => order.no === no)) found[no] = tracking;
    }
    return found;
  };

  return { lists, shipBy, exportB2, parseTracking };
}
