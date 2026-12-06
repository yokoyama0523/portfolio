import { orderStatus } from "../content/orderStatus";
import { ymd } from "../lib/dates";
import { priceOf, productById } from "./pricing";
import type { CartLine, Coupon, Order } from "./types";

export type CouponProblem =
  | "unknown"
  | "period"
  | "usedUp"
  | "once"
  | "members"
  | "minimum"
  | "target";

type CouponContext = {
  coupons: Coupon[];
  orders: Order[];
  email: string;
  member: boolean;
  lines: CartLine[];
  now: Date;
};

const live = (orders: Order[]) => orders.filter((order) => order.status !== orderStatus.cancelled);

export const couponUses = (orders: Order[], code: string) =>
  live(orders).filter((order) => order.coupon === code).length;

export const findCoupon = (coupons: Coupon[], code: string) =>
  coupons.find((coupon) => coupon.code === code.trim().toUpperCase()) ?? null;

export const checkCoupon = (
  code: string,
  { coupons, orders, email, member, lines, now }: CouponContext,
): { coupon: Coupon; problem: null } | { coupon: Coupon | null; problem: CouponProblem } => {
  const coupon = findCoupon(coupons, code);
  if (!coupon) return { coupon: null, problem: "unknown" };
  const today = ymd(now);
  if (!coupon.active || today < coupon.starts || today > coupon.ends)
    return { coupon, problem: "period" };
  if (coupon.limit && couponUses(orders, coupon.code) >= coupon.limit)
    return { coupon, problem: "usedUp" };
  if (coupon.members && !member) return { coupon, problem: "members" };
  if (
    coupon.once &&
    email &&
    live(orders).some((order) => order.email === email && order.coupon === coupon.code)
  )
    return { coupon, problem: "once" };
  const sub = lines.reduce((sum, line) => sum + priceOf(productById[line.id]) * line.qty, 0);
  if (sub < coupon.minimum) return { coupon, problem: "minimum" };
  if (coupon.target && !lines.some((line) => productById[line.id]?.category === coupon.target))
    return { coupon, problem: "target" };
  return { coupon, problem: null };
};
