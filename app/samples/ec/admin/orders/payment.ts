import { ordersPage } from "../../content/office/orders";
import { orderStatus } from "../../content/orderStatus";
import type { Order, Settings } from "../../store/types";

const text = ordersPage.detail.payState;
const DEFAULT_RATE = 10;
const DEFAULT_BRAND = "VISA";

const hashOf = (value: string) =>
  [...value].reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) % 1000003, 7);

export const taxIn = (total: number, rate = DEFAULT_RATE) =>
  Math.floor((total * rate) / (100 + rate));

export const cardOf = (settings: Settings, order: Order) => {
  const hash = hashOf(order.no);
  return {
    brand: settings.brands[hash % settings.brands.length] ?? DEFAULT_BRAND,
    last4: String(hash % 10000).padStart(4, "0"),
  };
};

export const paymentStateOf = (settings: Settings, order: Order) => {
  const shipped = order.status === orderStatus.shipped || order.status === orderStatus.done;
  if (order.pay === "card")
    return {
      label: shipped || settings.capture === "order" ? text.card.captured : text.card.paid,
      settled: true,
    };
  return {
    label: order.paid ? text[order.pay].paid : text[order.pay].waiting,
    settled: order.paid,
  };
};
