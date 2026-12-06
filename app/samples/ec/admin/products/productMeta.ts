import { categories } from "../../content/catalog";
import type { ProductMeta, ProductStatus } from "../../store/office/types";
import type { Tone } from "../common/StatusBadge";

const TAX = 1.1;

export const productStatusTone: Record<ProductStatus, Tone> = {
  active: "ok",
  preorder: "info",
  hidden: "neutral",
  draft: "warn",
};

export const marginOf = (meta: Pick<ProductMeta, "price" | "cost">) => {
  const net = meta.price / TAX;
  return net ? Math.round(((net - meta.cost) / net) * 100) : 0;
};

export const profitOf = (meta: Pick<ProductMeta, "price" | "cost">) =>
  Math.round(meta.price / TAX - meta.cost);

export const categoryLabel = (id: string) => categories.find((item) => item.id === id)?.ja ?? id;
