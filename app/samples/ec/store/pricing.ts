import { type Product, products } from "../content/catalog";
import { codFeeFor, quoteFor } from "./shipping";
import type { CartLine, Coupon, Destination, Settings, Totals } from "./types";

export const productById = Object.fromEntries(
  products.map((product) => [product.id, product]),
) as Record<string, Product>;

export const priceOf = (product: Product) => product.price;

export const yen = (value: number) => `¥${Math.round(value).toLocaleString("ja-JP")}`;

export type TotalsOptions = {
  pay?: string;
  gift?: boolean;
  dest?: Destination | null;
  coupon?: Coupon | null;
};

const PERCENT = 100;

export const couponDiscount = (lines: CartLine[], coupon?: Coupon | null) => {
  if (!coupon || coupon.kind === "shipping") return 0;
  const eligible = lines
    .filter((line) => !coupon.target || productById[line.id]?.category === coupon.target)
    .reduce((sum, line) => sum + priceOf(productById[line.id]) * line.qty, 0);
  return coupon.kind === "percent"
    ? Math.floor((eligible * coupon.value) / PERCENT)
    : Math.min(coupon.value, eligible);
};

export const cartTotals = (
  lines: CartLine[],
  settings: Settings,
  options: TotalsOptions = {},
): Totals => {
  const sub = lines.reduce((sum, line) => sum + priceOf(productById[line.id]) * line.qty, 0);
  const discount = couponDiscount(lines, options.coupon);
  const net = sub - discount;
  const quote = sub > 0 ? quoteFor(settings, net, options.dest) : null;
  const ship = options.coupon?.kind === "shipping" ? 0 : (quote?.fee ?? 0);
  const gift = options.gift ? settings.giftFee : 0;
  const base = net + ship + gift;
  const codFee = codFeeFor(settings, base);
  const cod = options.pay === "cod" && codFee !== null ? codFee : 0;
  return {
    sub,
    discount,
    ship,
    cod,
    gift,
    total: base + cod,
    quote,
    overLimit: base > settings.payLimit,
  };
};
