import { orderStatus } from "../../content/orderStatus";
import { useOffice } from "../../store/office/OfficeContext";
import { useShop } from "../../store/ShopContext";
import { newestFirst } from "../stats";
import { nextRankOf, rankOf, yearTotals } from "./rank";

export function useCustomer(email: string, now: Date) {
  const shop = useShop();
  const office = useOffice();
  const user = shop.users[email];
  const orders = newestFirst(shop.orders.all.filter((order) => order.email === email));
  const live = orders.filter((order) => order.status !== orderStatus.cancelled);
  const total = live.reduce((sum, order) => sum + order.total, 0);
  const ranks = office.data?.ranks ?? [];
  const year = yearTotals(shop.orders.all, now)[email] ?? 0;
  const [latest] = orders;

  return {
    found: Boolean(user) || orders.length > 0,
    email,
    user,
    name: user?.name ?? latest?.name ?? email,
    tel: user?.tel || latest?.addr.tel || "",
    orders,
    first: live.at(-1),
    stats: {
      total,
      count: live.length,
      average: live.length ? total / live.length : 0,
      last: live[0]?.at ?? "",
    },
    year,
    rank: user ? rankOf(ranks, year) : null,
    next: user ? nextRankOf(ranks, year) : null,
    returns: office.data?.returns.filter((item) => item.email === email) ?? [],
    inquiries: office.data?.inquiries.filter((item) => item.email === email) ?? [],
    addresses: user?.addresses ?? (latest ? [{ ...latest.addr, kana: "", main: true }] : []),
    setNews: (news: boolean) => shop.auth.save(email, { news }),
  };
}

export type Customer = ReturnType<typeof useCustomer>;
