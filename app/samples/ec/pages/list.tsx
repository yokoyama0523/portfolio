import { useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router";
import { Breadcrumb } from "../components/Breadcrumb";
import { EmptyState } from "../components/EmptyState";
import { ShopSelect } from "../components/form/ShopSelect";
import { Header } from "../components/Header";
import { Lines } from "../components/Lines";
import { FilterChips } from "../components/list/FilterChips";
import { FilterPanel } from "../components/list/FilterPanel";
import { ListPagination } from "../components/list/ListPagination";
import { Note } from "../components/Note";
import { PageTitle } from "../components/PageTitle";
import { ProductCard } from "../components/ProductCard";
import { ProductGrid } from "../components/ProductGrid";
import { ShopButton } from "../components/ShopButton";
import { NativeSelectOption } from "../components/ui/native-select";
import { Sheet, SheetContent, SheetTitle } from "../components/ui/sheet";
import { Wrap } from "../components/Wrap";
import { shop } from "../content/catalog";
import { listPage as text } from "../content/list";
import { paths } from "../content/paths";
import { pageMeta } from "../lib/meta";
import { useHydrated } from "../lib/useHydrated";
import {
  applyFilters,
  categoryName,
  type Filters,
  isCategory,
  isNewArrivals,
  type ListRoute,
  listPages,
  listUrl,
  PER_PAGE,
  readFilters,
} from "../store/filter";
import { useShop } from "../store/ShopContext";
import type { Route } from "./+types/list";

const noParams = new URLSearchParams();

const titleOf = (filters: Filters) =>
  filters.q
    ? text.titles.search(filters.q)
    : isNewArrivals(filters.cat)
      ? text.titles.isNew
      : filters.cat
        ? categoryName(filters.cat)
        : text.titles.all;

export const meta = ({ params }: Route.MetaArgs) => {
  const route: ListRoute = params;
  const filters = readFilters(route, noParams);
  if (!isCategory(filters.cat)) return pageMeta({ ...text.meta, noindex: true });
  const title = text.pageTitle(titleOf(filters), filters.page);
  return pageMeta({
    title: `${title}｜${shop.name}`,
    slug: listUrl(filters).slice(paths.home.length),
  });
};

export default function EcList() {
  const route: ListRoute = useParams();
  const [searchParams] = useSearchParams();
  const params = useHydrated() ? searchParams : noParams;
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const { stockOverrides } = useShop();
  const applied = readFilters(route, params);

  const change = (patch: Partial<Filters>) =>
    navigate(listUrl({ ...applied, ...patch, page: 1 }), { preventScrollReset: true });

  const title = titleOf(applied);
  const found = applyFilters(applied, stockOverrides);
  const pages = listPages(found.length);
  const page = Math.min(applied.page, pages);
  const shown = found.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <>
      <Header />
      <main className="pb-foot">
        <Wrap>
          <Breadcrumb items={[{ label: title }]} />
          <PageTitle>{text.pageTitle(title, page)}</PageTitle>
          <Note>{isNewArrivals(applied.cat) ? text.leads.isNew : ""}</Note>
          <div className="grid grid-cols-list items-start gap-lay-list max-md:grid-cols-one">
            <aside className="sticky top-20 max-md:hidden" aria-label={text.filterLabel}>
              <FilterPanel filters={applied} onChange={change} />
            </aside>
            <div>
              <div className="mt-3.5 mb-5.5 flex flex-wrap items-center justify-between gap-3">
                <div className="font-en text-10.5 tracking-16 text-mute uppercase">
                  <b className="mr-1.5 font-normal text-ink">{found.length}</b>
                  {text.count}
                </div>
                <FilterChips filters={applied} onChange={change} />
                <div className="flex items-center gap-2">
                  <ShopButton
                    type="button"
                    tone="g"
                    size="sm"
                    className="md:hidden"
                    onClick={() => setOpen(true)}
                  >
                    {text.open}
                  </ShopButton>
                  <ShopSelect
                    className="w-auto py-1.75 pr-8 text-12.5"
                    aria-label={text.sortLabel}
                    value={applied.sort}
                    onChange={(event) => change({ sort: event.target.value })}
                  >
                    {text.sorts.map((sort) => (
                      <NativeSelectOption key={sort.value} value={sort.value}>
                        {sort.label}
                      </NativeSelectOption>
                    ))}
                  </ShopSelect>
                </div>
              </div>
              <ProductGrid>
                {shown.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </ProductGrid>
              {found.length === 0 && (
                <EmptyState>
                  <Lines lines={text.empty} />
                </EmptyState>
              )}
              <ListPagination
                label={text.pagesLabel}
                page={page}
                pages={pages}
                hrefOf={(n) => listUrl({ ...applied, page: n })}
              />
            </div>
          </div>
        </Wrap>
      </main>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-full gap-0 overflow-y-auto bg-w px-gut pt-5 pb-25">
          <SheetTitle className="font-en text-12 font-normal tracking-20 uppercase">
            {text.filterLabel}
          </SheetTitle>
          <FilterPanel filters={applied} onChange={change} />
          <ShopButton
            type="button"
            className="fixed inset-x-gut bottom-4"
            onClick={() => setOpen(false)}
          >
            {text.apply}
          </ShopButton>
        </SheetContent>
      </Sheet>
    </>
  );
}
