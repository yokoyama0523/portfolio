import { adminPage } from "../../content/admin";
import { products } from "../../content/catalog";
import { useShop } from "../../store/ShopContext";

const low = adminPage.lowStock;

export type StockLevel = "ok" | "low" | "partial" | "out";

const levelOf = (left: number[]): StockLevel => {
  if (left.every((n) => n === 0)) return "out";
  if (left.some((n) => n === 0)) return "partial";
  if (left.some((n) => n <= low)) return "low";
  return "ok";
};

export const isLow = (count: number) => count > 0 && count <= low;

export const stockFilters: Record<string, (left: number[]) => boolean> = {
  all: () => true,
  low: (left) => left.some(isLow),
  out: (left) => left.some((n) => n === 0),
};

export function useStockRows(category: string[], query: string) {
  const { stock, admin } = useShop();
  const keyword = query.trim().toLowerCase();
  const rows = products
    .filter(
      (product) =>
        (!category.length || category.includes(product.category)) &&
        (!keyword || product.name.toLowerCase().includes(keyword)),
    )
    .flatMap((product) =>
      product.variants.map((variant) => {
        const left = product.sizes.map((size) => stock(product.id, variant.color, size));
        return {
          id: `${product.id}|${variant.color}`,
          product,
          variant,
          left,
          total: left.reduce((sum, n) => sum + n, 0),
          level: levelOf(left),
        };
      }),
    );
  return { rows, setStock: admin.setStock };
}

export type StockRow = ReturnType<typeof useStockRows>["rows"][number];
