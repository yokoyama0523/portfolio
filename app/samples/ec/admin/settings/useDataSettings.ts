import { useOffice } from "../../store/office/OfficeContext";
import { useShop } from "../../store/ShopContext";

export function useDataSettings() {
  const shop = useShop();
  const office = useOffice();
  const data = office.data;
  return {
    counts: {
      orders: shop.orders.all.length,
      users: Object.keys(shop.users).length,
      returns: data?.returns.length ?? 0,
      inquiries: data?.inquiries.length ?? 0,
      newsletters: data?.newsletters.length ?? 0,
      coupons: data?.coupons.length ?? 0,
    },
    reset: () => {
      shop.admin.reset();
      office.reload();
    },
  };
}
