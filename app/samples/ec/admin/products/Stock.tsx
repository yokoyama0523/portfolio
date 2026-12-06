import { useState } from "react";
import { useSearchParams } from "react-router";
import { image } from "../../assets";
import { Img } from "../../components/Img";
import { StatusPill } from "../../components/StatusPill";
import { adminPage } from "../../content/admin";
import { categories, products } from "../../content/catalog";
import { categoryName } from "../../store/filter";
import { priceOf, yen } from "../../store/pricing";
import { useShop } from "../../store/ShopContext";
import { SearchIcon } from "../../ui/Icons";
import { useToast } from "../../ui/ToastContext";
import { CommitInput } from "../CommitInput";
import {
  card,
  control,
  empty,
  mute,
  row,
  selectControl,
  smallControl,
  tab,
  tabCount,
  tableBase,
  tableWrap,
  tabs,
  td,
  tdRight,
  th,
  thRight,
  thumb,
  toolbar,
} from "../ui";

const text = adminPage.stock;
const low = adminPage.lowStock;

type Level = "ok" | "low" | "partial" | "out";

const levelOf = (left: number[]): Level =>
  left.every((n) => n === 0)
    ? "out"
    : left.some((n) => n === 0)
      ? "partial"
      : left.some((n) => n <= low)
        ? "low"
        : "ok";

const tones: Record<Level, "shipped" | "received" | "cancelled"> = {
  ok: "shipped",
  low: "received",
  partial: "cancelled",
  out: "cancelled",
};

export function Stock() {
  const { stock, admin } = useShop();
  const toast = useToast();
  const [params] = useSearchParams();
  const [filter, setFilter] = useState(() => params.get("stock") ?? "all");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const keyword = query.toLowerCase();

  const variants = products
    .filter(
      (product) =>
        (!category || product.category === category) &&
        (!keyword || product.name.toLowerCase().includes(keyword)),
    )
    .flatMap((product) =>
      product.variants.map((variant) => {
        const left = product.sizes.map((size) => stock(product.id, variant.color, size));
        return { product, variant, left, level: levelOf(left) };
      }),
    );
  const matches = (id: string, item: (typeof variants)[number]) =>
    id === "all" ||
    (id === "low" && item.left.some((n) => n > 0 && n <= low)) ||
    (id === "out" && item.left.some((n) => n === 0));
  const rows = variants.filter((item) => matches(filter, item));
  const skuCount = rows.reduce((sum, item) => sum + item.left.length, 0);

  return (
    <section className={card}>
      <div className="px-5 pt-3">
        <div className={tabs} role="tablist" aria-label={text.tabsLabel}>
          {text.tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={item.id === filter}
              className={tab}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
              <span className={tabCount}>
                {variants.filter((variant) => matches(item.id, variant)).length}
              </span>
            </button>
          ))}
        </div>
        <div className={toolbar}>
          <label className="relative flex-1 max-md:basis-full">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-mute" />
            <input
              className={`${control} w-full pl-8.5`}
              type="search"
              placeholder={text.search}
              aria-label={text.search}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <select
            className={selectControl}
            aria-label={text.allCategories}
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="">{text.allCategories}</option>
            {categories.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
          <span className={`${mute} ml-auto font-en tabular-nums max-md:ml-0`}>
            {text.count(new Set(rows.map((item) => item.product.id)).size, skuCount)}
          </span>
        </div>
      </div>
      <div className={tableWrap}>
        <table className={tableBase}>
          <thead>
            <tr>
              <th className={th}>{text.columns.product}</th>
              <th className={thRight}>{text.columns.price}</th>
              <th className={th}>{text.columns.sizes}</th>
              <th className={thRight}>{text.columns.total}</th>
              <th className={th}>{text.columns.status}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ product, variant, left, level }) => (
              <tr key={`${product.id}|${variant.color}`} className={row}>
                <td className={td}>
                  <span className="flex items-center gap-3.5">
                    <Img className={`w-10 ${thumb}`} image={image(variant.images[0])} />
                    <span className="grid gap-1">
                      <span className="font-en text-12.5 tracking-2">{product.name}</span>
                      <span className={mute}>
                        {variant.color}
                        <span className="mx-1.5 text-line">|</span>
                        {categoryName(product.category)}
                      </span>
                    </span>
                  </span>
                </td>
                <td className={tdRight}>{yen(priceOf(product))}</td>
                <td className={td}>
                  <span className="flex flex-wrap gap-2">
                    {product.sizes.map((size, i) => (
                      <span key={size} className="grid justify-items-center gap-1">
                        <span className="font-en text-10 text-mute" aria-hidden="true">
                          {size}
                        </span>
                        <CommitInput
                          key={left[i]}
                          className={`${smallControl} ${left[i] === 0 ? "border-sale text-sale" : left[i] <= low ? "border-received-edge" : ""}`}
                          type="number"
                          min={0}
                          defaultValue={left[i]}
                          aria-label={text.stockLabel(product.name, size)}
                          onCommit={(value) => {
                            admin.setStock(product.id, variant.color, size, Number(value));
                            toast(text.saved);
                          }}
                        />
                      </span>
                    ))}
                  </span>
                </td>
                <td className={tdRight}>{left.reduce((sum, n) => sum + n, 0)}</td>
                <td className={td}>
                  <StatusPill status="" tone={tones[level]} label={text.status[level]} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && <p className={empty}>{text.empty}</p>}
      </div>
      <p className={`${mute} border-t border-line px-5 py-3`}>{text.hint}</p>
    </section>
  );
}
