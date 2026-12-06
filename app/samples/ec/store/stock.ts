import type { Product } from "../content/catalog";
import { priceOf, productById } from "./pricing";

export type StockOverrides = Record<string, number>;

const HASH_BASE = 31;
const HASH_MOD = 997;
const SOLD_OUT_EVERY = 11;
const LAST_ONE_EVERY = 7;
const ONE_SIZE_DEPTH = 2;
const DEPTHS = [
  { from: 500000, base: 2, spread: 3 },
  { from: 200000, base: 3, spread: 4 },
  { from: 0, base: 4, spread: 6 },
];

export const skuKey = (id: string, color: string, size: string) => `${id}|${color}|${size}`;

export const baseStock = (id: string, color: string, size: string) => {
  let hash = 0;
  for (const char of skuKey(id, color, size))
    hash = (hash * HASH_BASE + char.charCodeAt(0)) % HASH_MOD;
  if (hash % SOLD_OUT_EVERY === 0) return 0;
  if (hash % LAST_ONE_EVERY === 0) return 1;
  const product = productById[id];
  const price = product ? priceOf(product) : 0;
  const depth = DEPTHS.find((tier) => price >= tier.from) ?? DEPTHS[DEPTHS.length - 1];
  const units = depth.base + (hash % depth.spread);
  return product?.sizes.length === 1 ? units * ONE_SIZE_DEPTH : units;
};

export const stockOf = (overrides: StockOverrides, id: string, color: string, size: string) => {
  const key = skuKey(id, color, size);
  return key in overrides ? overrides[key] : baseStock(id, color, size);
};

export const productStock = (overrides: StockOverrides, product: Product) =>
  product.variants.reduce(
    (sum, variant) =>
      sum +
      product.sizes.reduce(
        (inner, size) => inner + stockOf(overrides, product.id, variant.color, size),
        0,
      ),
    0,
  );
