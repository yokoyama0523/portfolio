import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { Lines } from "~/samples/shared/Lines";
import { sampleMeta } from "~/samples/shared/meta";
import { useHydrated } from "~/samples/shared/useHydrated";
import { Breadcrumb } from "../components/Breadcrumb";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { ProductCard } from "../components/ProductCard";
import { categories, shop, swatchOf } from "../content/catalog";
import { listPage as text } from "../content/list";
import { paths } from "../content/paths";
import {
  allColors,
  allSizes,
  applyFilters,
  categoryName,
  type Filters,
  PER_PAGE,
  readFilters,
  writeFilters,
} from "../store/filter";
import { useShop } from "../store/ShopContext";
import { btn, empty, grid, note, title as titleClass, wrap } from "../ui";
import type { Route } from "./+types/list";

const titleOf = (filters: Filters) =>
  filters.q
    ? text.titles.search(filters.q)
    : filters.isNew
      ? text.titles.isNew
      : filters.sale
        ? text.titles.sale
        : filters.cat
          ? categoryName(filters.cat)
          : text.titles.all;

export const meta = ({ location }: Route.MetaArgs) => {
  const filters = readFilters(new URLSearchParams(location.search));
  const filtered = Boolean(filters.q || filters.isNew || filters.sale || filters.cat);
  return sampleMeta(
    "ec",
    filtered ? { ...text.meta, title: `${titleOf(filters)}｜${shop.name}` } : text.meta,
  );
};

const toggle = (list: string[], value: string) =>
  list.includes(value) ? list.filter((item) => item !== value) : [...list, value];

const noParams = new URLSearchParams();

const heading = "mb-2 border-t border-line pt-4.5 text-12 font-medium tracking-8";
const check = "flex cursor-pointer items-center gap-2 py-1 text-12.5";
const box = "m-0 size-3.5 accent-ink";
const sizeOption =
  "flex cursor-pointer items-center gap-0 border border-line px-2.5 py-1 text-12.5 has-checked:border-ink has-checked:bg-ink has-checked:text-w";
const pageBox = "grid h-9 min-w-9 place-items-center border text-12.5";

export default function EcList() {
  const [searchParams, setParams] = useSearchParams();
  const params = useHydrated() ? searchParams : noParams;
  const applied = readFilters(params);
  const [draft, setDraft] = useState(applied);
  const [open, setOpen] = useState(false);
  const { stockOverrides } = useShop();
  const paramKey = params.toString();

  useEffect(() => {
    setDraft(readFilters(new URLSearchParams(paramKey)));
  }, [paramKey]);

  const go = (next: Filters) => {
    setParams(writeFilters(next));
    setOpen(false);
  };
  const change = (patch: Partial<Filters>) => {
    const next = { ...draft, ...patch, page: 1 };
    setDraft(next);
    if (window.matchMedia(text.desktopQuery).matches) go(next);
  };

  const title = titleOf(applied);
  const found = applyFilters(applied, stockOverrides);
  const pages = Math.max(1, Math.ceil(found.length / PER_PAGE));
  const page = Math.min(applied.page, pages);
  const shown = found.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const lead = applied.sale ? text.leads.sale : applied.isNew ? text.leads.isNew : "";
  const chips = [
    ...applied.colors.map((color) => ({
      label: color,
      patch: { colors: applied.colors.filter((c) => c !== color) },
    })),
    ...applied.sizes.map((size) => ({
      label: text.chips.size(size),
      patch: { sizes: applied.sizes.filter((s) => s !== size) },
    })),
    ...(applied.price
      ? [
          {
            label: text.prices.find((p) => p.value === applied.price)?.label ?? "",
            patch: { price: "" },
          },
        ]
      : []),
    ...(applied.inStock ? [{ label: text.chips.inStock, patch: { inStock: false } }] : []),
    ...(applied.q ? [{ label: text.chips.search(applied.q), patch: { q: "" } }] : []),
  ];

  return (
    <>
      <Header />
      <main className={`group/list ${wrap}`} data-open={open || undefined}>
        <Breadcrumb items={[{ label: title }]} />
        <h1 className={titleClass}>{title}</h1>
        <p className={note}>{lead}</p>
        <div className="grid grid-cols-list items-start gap-lay-list max-md:grid-cols-one">
          <aside
            className="sticky top-20 max-md:fixed max-md:inset-0 max-md:z-50 max-md:hidden max-md:overflow-auto max-md:bg-w max-md:px-gut max-md:pt-5 max-md:pb-25 max-md:group-data-open/list:block"
            aria-label={text.filterLabel}
          >
            <button
              type="button"
              className="ml-auto block border border-line px-3 py-1.5 text-12.5 md:hidden"
              onClick={() => setOpen(false)}
            >
              {text.close}
            </button>
            <h3 className={heading}>{text.headings.category}</h3>
            <div>
              {[{ id: "", name: text.allCategories }, ...categories].map((category) => (
                <label key={category.id} className={check}>
                  <input
                    className={box}
                    type="radio"
                    name="cat"
                    value={category.id}
                    checked={draft.cat === category.id}
                    onChange={() => change({ cat: category.id })}
                  />
                  {category.name}
                </label>
              ))}
            </div>
            <h3 className={heading}>{text.headings.color}</h3>
            <div>
              {allColors.map((color) => (
                <label key={color} className={check}>
                  <input
                    className={box}
                    type="checkbox"
                    name="color"
                    value={color}
                    checked={draft.colors.includes(color)}
                    onChange={() => change({ colors: toggle(draft.colors, color) })}
                  />
                  <i
                    className="inline-block size-3 rounded-circle border border-swatch-edge"
                    style={{ background: swatchOf(color) }}
                  />
                  {color}
                </label>
              ))}
            </div>
            <h3 className={heading}>{text.headings.size}</h3>
            <div className="flex flex-wrap gap-1.5">
              {allSizes.map((option) => (
                <label key={option} className={sizeOption}>
                  <input
                    className="absolute m-0 size-0 opacity-0"
                    type="checkbox"
                    name="size"
                    value={option}
                    checked={draft.sizes.includes(option)}
                    onChange={() => change({ sizes: toggle(draft.sizes, option) })}
                  />
                  {option}
                </label>
              ))}
            </div>
            <h3 className={heading}>{text.headings.price}</h3>
            <div>
              {text.prices.map((price) => (
                <label key={price.value} className={check}>
                  <input
                    className={box}
                    type="radio"
                    name="price"
                    value={price.value}
                    checked={draft.price === price.value}
                    onChange={() => change({ price: price.value })}
                  />
                  {price.label}
                </label>
              ))}
            </div>
            <h3 className={heading}>{text.headings.stock}</h3>
            <label className={check}>
              <input
                className={box}
                type="checkbox"
                checked={draft.inStock}
                onChange={() => change({ inStock: !draft.inStock })}
              />
              {text.inStock}
            </label>
            <Link
              className="mt-4.5 inline-block border-b border-line text-11.5 text-mute"
              to={paths.list()}
            >
              {text.clear}
            </Link>
            <button
              type="button"
              className={`${btn()} w-full max-md:fixed max-md:inset-x-gut max-md:bottom-4 max-md:w-auto md:hidden`}
              onClick={() => go(draft)}
            >
              {text.apply}
            </button>
          </aside>
          <div>
            <div className="mt-3.5 mb-5.5 flex flex-wrap items-center justify-between gap-3">
              <div className="text-12.5">
                <b className="mr-0.5 text-16 font-medium">{found.length}</b>
                {text.count}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {chips.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    className="rounded-pill border border-line px-2.5 py-0.75 text-11.5"
                    onClick={() => go({ ...applied, ...chip.patch, page: 1 })}
                  >
                    {chip.label}
                    <span className="text-mute">{" ×"}</span>
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className={btn("g", "sm", "hidden max-md:inline-flex")}
                  onClick={() => setOpen(true)}
                >
                  {text.open}
                </button>
                <select
                  className="m-0 w-auto appearance-none border border-line py-1.75 pr-7 pl-2.5 text-12.5 select-arrow"
                  aria-label={text.sortLabel}
                  value={applied.sort}
                  onChange={(event) => go({ ...applied, sort: event.target.value, page: 1 })}
                >
                  {text.sorts.map((sort) => (
                    <option key={sort.value} value={sort.value}>
                      {sort.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className={grid}>
              {shown.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            {found.length === 0 && (
              <div className={empty}>
                <Lines lines={text.empty} />
              </div>
            )}
            <nav className="mt-10 flex justify-center gap-1.5" aria-label={text.pagesLabel}>
              {pages > 1 &&
                Array.from({ length: pages }, (_, i) => i + 1).map((n) =>
                  n === page ? (
                    <span
                      key={n}
                      className={`${pageBox} border-ink bg-ink text-w`}
                      aria-current="page"
                    >
                      {n}
                    </span>
                  ) : (
                    <Link
                      key={n}
                      className={`${pageBox} border-line`}
                      to={`?${writeFilters({ ...applied, page: n })}`}
                    >
                      {n}
                    </Link>
                  ),
                )}
            </nav>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
