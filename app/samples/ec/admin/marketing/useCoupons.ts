import { categories } from "../../content/catalog";
import { marketingPage } from "../../content/office/marketing";
import { orderStatus } from "../../content/orderStatus";
import { addDays, ymd } from "../../lib/dates";
import { couponUses } from "../../store/coupons";
import { useOffice } from "../../store/office/OfficeContext";
import { yen } from "../../store/pricing";
import { useShop } from "../../store/ShopContext";
import { quoteFor } from "../../store/shipping";
import type { Coupon } from "../../store/types";
import type { Tone } from "../common/StatusBadge";

const text = marketingPage.coupons;
const NEW_DAYS = 30;

export type CouponState = "live" | "soon" | "ended" | "off";

export const couponTone: Record<CouponState, Tone> = {
  live: "ok",
  soon: "info",
  ended: "neutral",
  off: "warn",
};

const categoryJa = (id: string) => categories.find((item) => item.id === id)?.ja ?? id;

export const effectOf = (coupon: Coupon) => {
  if (coupon.kind === "percent") return text.effect.percent(coupon.value);
  if (coupon.kind === "yen") return text.effect.yen(yen(coupon.value));
  return text.effect.shipping;
};

export const rulesOf = (coupon: Coupon) => {
  const list = [
    coupon.minimum ? text.rules.minimum(yen(coupon.minimum)) : "",
    coupon.target ? text.rules.target(categoryJa(coupon.target)) : "",
    coupon.members ? text.rules.members : "",
    coupon.once ? text.rules.once : "",
    coupon.limit ? text.rules.limit(coupon.limit) : "",
  ].filter(Boolean);
  return list.length ? list.join("、") : text.rules.none;
};

export const blankCoupon = (now: Date): Coupon => ({
  code: "",
  name: "",
  kind: "percent",
  value: 10,
  minimum: 0,
  target: "",
  starts: ymd(now),
  ends: ymd(addDays(now, NEW_DAYS)),
  limit: 0,
  once: true,
  members: false,
  active: true,
});

export function useCoupons(now: Date) {
  const office = useOffice();
  const { orders, settings } = useShop();
  const today = ymd(now);
  const coupons = office.data?.coupons ?? [];
  const usesOf = (coupon: Coupon) => couponUses(orders.all, coupon.code);

  const stateOf = (coupon: Coupon): CouponState => {
    if (!coupon.active) return "off";
    if (today < coupon.starts) return "soon";
    if (today > coupon.ends || (coupon.limit > 0 && usesOf(coupon) >= coupon.limit)) return "ended";
    return "live";
  };

  const discountOf = (coupon: Coupon) =>
    orders.all
      .filter((order) => order.coupon === coupon.code && order.status !== orderStatus.cancelled)
      .reduce(
        (sum, order) =>
          sum +
          (coupon.kind === "shipping"
            ? (quoteFor(settings, order.sub - order.discount, order.addr)?.fee ?? 0)
            : order.discount),
        0,
      );

  const rows = coupons.map((coupon) => ({
    coupon,
    state: stateOf(coupon),
    uses: usesOf(coupon),
    discount: discountOf(coupon),
  }));

  const ordersWith = (code: string) => orders.all.filter((order) => order.coupon === code);

  const save = (draft: Coupon, original?: Coupon) => {
    const code = draft.code.trim().toUpperCase();
    if (!code) return text.editor.needCode;
    if (coupons.some((item) => item.code === code && item.code !== original?.code))
      return text.editor.taken;
    const next = { ...draft, code, name: draft.name.trim() || effectOf(draft) };
    office.update("coupons", (current) =>
      original
        ? current.map((item) => (item.code === original.code ? next : item))
        : [next, ...current],
    );
    return "";
  };

  return { rows, ordersWith, save };
}

export type CouponRow = ReturnType<typeof useCoupons>["rows"][number];
