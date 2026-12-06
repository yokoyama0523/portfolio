import { checkoutPage } from "../../content/checkout";
import { orderStatus } from "../../content/orderStatus";
import { addDays, fromYmd, ymd } from "../../lib/dates";
import { quoteFor, shipDay } from "../../store/shipping";
import type { Order, Settings } from "../../store/types";

export const awaitingPayment = (order: Order) =>
  order.pay === "cvs" &&
  !order.paid &&
  (order.status === orderStatus.received || order.status === orderStatus.preparing);

export const readyToShip = (order: Order) =>
  (order.status === orderStatus.received || order.status === orderStatus.preparing) &&
  !awaitingPayment(order);

export const shipByOf = (settings: Settings, order: Order) => {
  const earliest = shipDay(settings, new Date(order.at));
  if (order.delivery.date === checkoutPage.delivery.none) return ymd(earliest);
  const quote = quoteFor(settings, order.sub, order.addr);
  const latest = addDays(fromYmd(order.delivery.date), -(quote?.days ?? 1));
  return ymd(latest > earliest ? latest : earliest);
};

export const cvsDueOf = (settings: Settings, order: Order) =>
  ymd(addDays(new Date(order.at), settings.cvsDays));
