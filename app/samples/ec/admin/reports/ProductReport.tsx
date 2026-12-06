import { useState } from "react";
import { Link } from "react-router";
import { image } from "../../assets";
import { Img } from "../../components/Img";
import { reportsPage } from "../../content/office/reports";
import { paths } from "../../content/paths";
import { useOffice } from "../../store/office/OfficeContext";
import { productById, yen } from "../../store/pricing";
import { useShop } from "../../store/ShopContext";
import { DownloadIcon } from "../Icons";
import { BarList, download, Panel, ratio, useNow } from "../kit";
import { categoryLabel } from "../products/ProductList";
import { ordersCsv } from "../stats";
import {
  empty,
  mute,
  secondary,
  tableBase,
  tableWrap,
  td,
  tdRight,
  th,
  thRight,
  thumb,
} from "../ui";
import { rangeOf } from "./data";
import { RangePicker } from "./RangePicker";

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
const c = text.columns;

export function ProductReport() {
  const { orders } = useShop();
  const office = useOffice();
  const now = useNow();
  const [days, setDays] = useState(30);
  if (!now) return null;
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
    .map(([id, row]) => ({ id, product: productById[id], ...row }))
    .sort((a, b) => b.sales - a.sales);
  const categorySales: Record<string, number> = {};
  for (const row of ranking) {
    const key = row.product?.category ?? "";
    categorySales[key] = (categorySales[key] ?? 0) + row.sales;
  }
  const byCategory = Object.entries(categorySales)
    .sort((a, b) => b[1] - a[1])
    .map(([id, value]) => ({ id, label: categoryLabel(id), value, display: yen(value) }));
  const bySize = sizeOrder
    .filter((key) => sizes[key])
    .map((key) => ({
      id: key,
      label: sizeLabel(key),
      value: sizes[key],
      display: text.units(sizes[key]),
    }));

  return (
    <div className="grid grid-cols-one gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <RangePicker value={days} onChange={setDays} />
        <button
          type="button"
          className={secondary}
          onClick={() =>
            download(
              text.csvName,
              ordersCsv(
                Object.values(c),
                ranking.map((row, i) => [
                  i + 1,
                  row.product?.name ?? row.id,
                  row.units,
                  row.sales,
                  ratio(row.sales, total),
                  returned[row.id] ?? 0,
                ]),
              ),
            )
          }
        >
          <DownloadIcon className="size-3.5" />
          {reportsPage.csv}
        </button>
      </div>
      <Panel title={text.ranking} flush>
        <div className={tableWrap}>
          <table className={tableBase}>
            <thead>
              <tr>
                <th className={`${th} w-12`}>{c.rank}</th>
                <th className={th}>{c.product}</th>
                <th className={thRight}>{c.units}</th>
                <th className={thRight}>{c.sales}</th>
                <th className={thRight}>{c.share}</th>
                <th className={thRight}>{c.returns}</th>
              </tr>
            </thead>
            <tbody>
              {ranking.map((row, i) => (
                <tr key={row.id}>
                  <td className={`${td} font-en text-mute tabular-nums`}>{i + 1}</td>
                  <td className={td}>
                    <span className="flex items-center gap-3">
                      {row.product && (
                        <Img
                          className={`w-7 ${thumb}`}
                          image={image(row.product.variants[0].images[0])}
                        />
                      )}
                      <Link
                        className="font-en whitespace-nowrap underline-offset-4 hover:underline"
                        to={paths.admin("products", "edit", `id=${row.id}`)}
                      >
                        {row.product?.name ?? row.id}
                      </Link>
                    </span>
                  </td>
                  <td className={tdRight}>{row.units}</td>
                  <td className={tdRight}>{yen(row.sales)}</td>
                  <td className={tdRight}>{ratio(row.sales, total)}</td>
                  <td className={tdRight}>{returned[row.id] ?? <span className={mute}>0</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {ranking.length === 0 && <p className={empty}>{text.none}</p>}
        </div>
      </Panel>
      <div className="grid grid-cols-two gap-4 max-md:grid-cols-one">
        <Panel title={text.byCategory}>
          <BarList rows={byCategory} />
        </Panel>
        <Panel title={text.bySize}>
          <BarList rows={bySize} />
        </Panel>
      </div>
    </div>
  );
}
