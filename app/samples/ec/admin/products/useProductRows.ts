import { productsPage } from "../../content/office/products";
import { download } from "../../lib/download";
import { useOffice } from "../../store/office/OfficeContext";
import type { ProductMeta, ProductStatus } from "../../store/office/types";
import { productById } from "../../store/pricing";
import { useShop } from "../../store/ShopContext";
import { ordersCsv } from "../stats";
import { categoryLabel } from "./productMeta";

const text = productsPage.list;

type StockOf = (id: string, color: string, size: string) => number;

const rowOf = (id: string, meta: ProductMeta, stock: StockOf) => {
  const product = productById[id];
  const skus = product
    ? product.variants.flatMap((variant) =>
        product.sizes.map((size) => stock(id, variant.color, size)),
      )
    : [];
  return {
    id,
    meta,
    product,
    units: skus.reduce((sum, n) => sum + n, 0),
    skus: skus.length,
    out: skus.filter((n) => n === 0).length,
  };
};

export type ProductRow = ReturnType<typeof rowOf>;

const csvOf = (list: ProductRow[]) =>
  ordersCsv(
    text.csvHead,
    list.map((item) => [
      item.meta.code,
      item.meta.name,
      categoryLabel(item.meta.category),
      item.meta.price,
      item.meta.cost,
      productsPage.status[item.meta.status],
      item.units,
    ]),
  );

export function useProductRows() {
  const office = useOffice();
  const { stock } = useShop();
  const rows = Object.entries(office.data?.products ?? {}).map(([id, meta]) =>
    rowOf(id, meta, stock),
  );

  const setStatus = (ids: string[], status: ProductStatus) => {
    const stamp = new Date().toISOString().slice(0, 10);
    office.update("products", (list) =>
      Object.fromEntries(
        Object.entries(list).map(([id, meta]) => [
          id,
          ids.includes(id) ? { ...meta, status, updated: stamp } : meta,
        ]),
      ),
    );
  };

  const exportCsv = (list: ProductRow[]) => download(text.csvName, csvOf(list));

  return { rows, setStatus, exportCsv };
}
