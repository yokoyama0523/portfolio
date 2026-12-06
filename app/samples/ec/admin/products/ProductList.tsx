import { useState } from "react";
import { Link } from "react-router";
import { image } from "../../assets";
import { Img } from "../../components/Img";
import { categories } from "../../content/catalog";
import { productsPage } from "../../content/office/products";
import { paths } from "../../content/paths";
import { useOffice } from "../../store/office/OfficeContext";
import type { ProductMeta, ProductStatus } from "../../store/office/types";
import { productById, yen } from "../../store/pricing";
import { useShop } from "../../store/ShopContext";
import { SearchIcon } from "../../ui/Icons";
import { useToast } from "../../ui/ToastContext";
import { DownloadIcon, PlusIcon } from "../Icons";
import { Badge, download, Lead, Pager, pageOf, Tabs, type Tone } from "../kit";
import { dateStamp, ordersCsv } from "../stats";
import {
  above,
  card,
  check,
  control,
  empty,
  mute,
  primary,
  quiet,
  row,
  rowLink,
  secondary,
  selectControl,
  tableBase,
  tableWrap,
  td,
  tdRight,
  th,
  thRight,
  thumb,
  toolbar,
} from "../ui";

const text = productsPage.list;
const c = text.columns;
const PER_PAGE = 20;
const TAX = 1.1;

export const statusTone: Record<ProductStatus, Tone> = {
  active: "ok",
  preorder: "info",
  hidden: "neutral",
  draft: "warn",
};

export const marginOf = (meta: ProductMeta) => {
  const net = meta.price / TAX;
  return net ? Math.round(((net - meta.cost) / net) * 100) : 0;
};

export const categoryLabel = (id: string) => categories.find((item) => item.id === id)?.ja ?? id;

export function useProductRows() {
  const office = useOffice();
  const { stock } = useShop();
  return Object.entries(office.data?.products ?? {}).map(([id, meta]) => {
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
  });
}

export function ProductList() {
  const office = useOffice();
  const toast = useToast();
  const rows = useProductRows();
  const [tab, setTab] = useState("");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const keyword = query.trim().toLowerCase();
  const matched = rows.filter(
    (item) =>
      (!category || item.meta.category === category) &&
      (!keyword || `${item.meta.name}${item.meta.code}`.toLowerCase().includes(keyword)),
  );
  const shown = matched.filter((item) => !tab || item.meta.status === tab);
  const view = pageOf(shown, page, PER_PAGE);
  const allPicked = view.rows.length > 0 && view.rows.every((item) => picked.includes(item.id));

  const bulk = (status: "active" | "hidden") => {
    const stamp = new Date().toISOString().slice(0, 10);
    office.update("products", (list) =>
      Object.fromEntries(
        Object.entries(list).map(([id, meta]) => [
          id,
          picked.includes(id) ? { ...meta, status, updated: stamp } : meta,
        ]),
      ),
    );
    toast(text.bulkDone(picked.length, productsPage.status[status]));
    setPicked([]);
  };

  return (
    <>
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <Lead>{text.lead}</Lead>
        <div className="flex gap-2">
          <button
            type="button"
            className={secondary}
            onClick={() =>
              download(
                text.csvName,
                ordersCsv(
                  text.csvHead,
                  shown.map((item) => [
                    item.meta.code,
                    item.meta.name,
                    categoryLabel(item.meta.category),
                    item.meta.price,
                    item.meta.cost,
                    productsPage.status[item.meta.status],
                    item.units,
                  ]),
                ),
              )
            }
          >
            <DownloadIcon className="size-3.5" />
            {text.csv}
          </button>
          <Link className={primary} to={paths.admin("products", "edit")}>
            <PlusIcon className="size-3.5" />
            {text.create}
          </Link>
        </div>
      </div>
      <section className={card}>
        <div className="px-5 pt-3">
          <Tabs
            items={text.tabs.map((item) => ({
              ...item,
              count: matched.filter((row) => !item.id || row.meta.status === item.id).length,
            }))}
            value={tab}
            label={text.lead}
            onChange={(id) => {
              setTab(id);
              setPage(1);
              setPicked([]);
            }}
          />
          <div className={toolbar}>
            <label className="relative flex-1 max-md:basis-full">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-mute" />
              <input
                className={`${control} w-full pl-8.5`}
                type="search"
                placeholder={text.search}
                aria-label={text.search}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setPage(1);
                }}
              />
            </label>
            <select
              className={selectControl}
              aria-label={text.allCategories}
              value={category}
              onChange={(event) => {
                setCategory(event.target.value);
                setPage(1);
              }}
            >
              <option value="">{text.allCategories}</option>
              {categories.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.ja}
                </option>
              ))}
            </select>
          </div>
        </div>
        {picked.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 border-t border-line bg-admin-head px-5 py-2.5">
            <b className="mr-2 text-12 font-medium">{text.selected(picked.length)}</b>
            <button
              type="button"
              className={`${secondary} h-8 px-3`}
              onClick={() => bulk("active")}
            >
              {text.bulk.active}
            </button>
            <button
              type="button"
              className={`${secondary} h-8 px-3`}
              onClick={() => bulk("hidden")}
            >
              {text.bulk.hidden}
            </button>
            <button type="button" className={`${quiet} ml-auto`} onClick={() => setPicked([])}>
              {text.clear}
            </button>
          </div>
        )}
        <div className={tableWrap}>
          <table className={tableBase}>
            <thead>
              <tr>
                <th className={`${th} w-10 pr-0`}>
                  <input
                    className={check}
                    type="checkbox"
                    aria-label={text.selectAll}
                    checked={allPicked}
                    onChange={() => setPicked(allPicked ? [] : view.rows.map((item) => item.id))}
                  />
                </th>
                <th className={th}>{c.product}</th>
                <th className={th}>{c.code}</th>
                <th className={th}>{c.category}</th>
                <th className={thRight}>{c.price}</th>
                <th className={thRight}>{c.margin}</th>
                <th className={thRight}>{c.stock}</th>
                <th className={th}>{c.status}</th>
                <th className={th}>{c.updated}</th>
              </tr>
            </thead>
            <tbody>
              {view.rows.map((item) => (
                <tr key={item.id} className={row}>
                  <td className={`${td} pr-0`}>
                    <input
                      className={`${check} ${above}`}
                      type="checkbox"
                      aria-label={text.select(item.meta.name)}
                      checked={picked.includes(item.id)}
                      onChange={() =>
                        setPicked((list) =>
                          list.includes(item.id)
                            ? list.filter((id) => id !== item.id)
                            : [...list, item.id],
                        )
                      }
                    />
                  </td>
                  <td className={td}>
                    <span className="flex items-center gap-3">
                      {item.product ? (
                        <Img
                          className={`w-8 ${thumb}`}
                          image={image(item.product.variants[0].images[0])}
                        />
                      ) : (
                        <span className={`block w-8 ${thumb}`} />
                      )}
                      <span className="grid">
                        <Link
                          className={`${rowLink} font-normal`}
                          to={paths.admin("products", "edit", `id=${item.id}`)}
                        >
                          {item.meta.name}
                        </Link>
                        <span className={mute}>
                          {item.product
                            ? `${text.colors(item.product.variants.length)}　${text.skus(item.skus)}`
                            : ""}
                        </span>
                      </span>
                    </span>
                  </td>
                  <td className={`${td} font-en whitespace-nowrap text-mute`}>{item.meta.code}</td>
                  <td className={`${td} whitespace-nowrap`}>{categoryLabel(item.meta.category)}</td>
                  <td className={tdRight}>{yen(item.meta.price)}</td>
                  <td className={tdRight}>{marginOf(item.meta)}%</td>
                  <td className={tdRight}>
                    {text.units(item.units)}
                    {item.out > 0 && (
                      <span className="block text-11 text-sale">
                        {productsPage.stockOut(item.out)}
                      </span>
                    )}
                  </td>
                  <td className={td}>
                    <Badge tone={statusTone[item.meta.status]}>
                      {productsPage.status[item.meta.status]}
                    </Badge>
                  </td>
                  <td className={`${td} font-en whitespace-nowrap text-mute tabular-nums`}>
                    {dateStamp(item.meta.updated)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {shown.length === 0 && <p className={empty}>{text.empty}</p>}
        </div>
        <Pager
          total={shown.length}
          start={view.start}
          shown={view.rows.length}
          current={view.current}
          pages={view.pages}
          onPage={setPage}
        />
      </section>
    </>
  );
}
