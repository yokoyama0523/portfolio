import { orderStatus } from "../../content/orderStatus";
import { useOffice } from "../../store/office/OfficeContext";
import { useShop } from "../../store/ShopContext";
import { readyToShip } from "../orders/shipment";

export function useNavCounts(): Record<string, number> {
  const { orders } = useShop();
  const data = useOffice().data;
  return {
    "orders/": orders.all.filter((order) => order.status === orderStatus.received).length,
    "orders/shipping": orders.all.filter(readyToShip).length,
    "orders/returns": data?.returns.filter((item) => item.status === "requested").length ?? 0,
    "customers/inquiries": data?.inquiries.filter((item) => item.status === "open").length ?? 0,
  };
}
