import { reportsPage } from "../../content/office/reports";
import { download } from "../../lib/download";
import { useOffice } from "../../store/office/OfficeContext";
import { productById } from "../../store/pricing";
import { useShop } from "../../store/ShopContext";
import { categoryLabel } from "../products/productMeta";
import { ordersCsv, ratio } from "../stats";
import { rangeOf } from "./data";

const text = reportsPage.products;

type SizeKind = keyof typeof text.sizeKinds;

const kindOf = (id: string): SizeKind => {
  const product = productById[id];
  if (!product || product.sizes.length === 1) return "free";
  return product.category === "shoes" ? "shoes" : "wear";
};

const sizeKey = (id: string, size: string) => `${kindOf(id)}:${size}`;

const sizeOrder = (Object.keys(text.sizeKinds) as SizeKind[]).flatMap((kind) =>
  [
    ...new Set(
      Object.values(productById)
        .filter((product) => kindOf(product.id) === kind)
        .flatMap((product) => product.sizes),
    ),
  ].map((size) => `${kind}:${size}`),
);

const sizeLabel = (key: string) => {
  const [kind, size] = key.split(":") as [SizeKind, string];
  return kind === "free" ? text.sizeKinds.free : `${text.sizeKinds[kind]} ${size}`;
};

export function useProductReport(now: Date, days: number) {
  const { orders } = useShop();
  const office = useOffice();
  const current = rangeOf(orders.all, now, days);
  const tally: Record<string, { units: number; sales: number }> = {};
  const sizes: Record<string, number> = {};
  for (const order of current.live)
    for (const item of order.items) {
      const row = tally[item.id] ?? { units: 0, sales: 0 };
      tally[item.id] = { units: row.units + item.qty, sales: row.sales + item.price * item.qty };
      const key = sizeKey(item.id, item.size);
      sizes[key] = (sizes[key] ?? 0) + item.qty;
    }
  const returned: Record<string, number> = {};
  for (const entry of office.data?.returns ?? [])
    if (current.inside(entry.at))
      for (const line of entry.lines) returned[line.id] = (returned[line.id] ?? 0) + line.qty;
  const total = Object.values(tally).reduce((sum, row) => sum + row.sales, 0);
  const ranking = Object.entries(tally)
    .map(([id, row]) => ({
      id,
      name: productById[id]?.name ?? id,
      category: productById[id]?.category ?? "",
      ...row,
      share: total ? row.sales / total : 0,
      returns: returned[id] ?? 0,
    }))
    .sort((a, b) => b.sales - a.sales)
    .map((row, i) => ({ ...row, rank: i + 1 }));

  const categorySales: Record<string, number> = {};
  for (const row of ranking)
    categorySales[row.category] = (categorySales[row.category] ?? 0) + row.sales;

  return {
    ranking,
    byCategory: Object.entries(categorySales)
      .sort((a, b) => b[1] - a[1])
      .map(([id, value]) => ({ id, label: categoryLabel(id), value })),
    bySize: sizeOrder
      .filter((key) => sizes[key])
      .map((key) => ({ key, label: sizeLabel(key), value: sizes[key] })),
    exportCsv: () =>
      download(
        text.csvName,
        ordersCsv(
          Object.values(text.columns),
          ranking.map((row) => [
            row.rank,
            row.name,
            row.units,
            row.sales,
            ratio(row.sales, total),
            row.returns,
          ]),
        ),
      ),
  };
}

export type ProductRank = ReturnType<typeof useProductReport>["ranking"][number];
