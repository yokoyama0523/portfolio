import { toast } from "sonner";
import { adminPage } from "../../content/admin";
import { categories } from "../../content/catalog";
import { priceOf, yen } from "../../store/pricing";
import { CommitInput } from "../common/CommitInput";
import { CountTabs } from "../common/CountTabs";
import { FilterSelect } from "../common/FilterSelect";
import { PageHeader } from "../common/PageHeader";
import { Panel } from "../common/Panel";
import { SearchInput } from "../common/SearchInput";
import { StatusBadge, type Tone } from "../common/StatusBadge";
import { Thumb } from "../common/Thumb";
import { Toolbar } from "../common/Toolbar";
import type { ScreenProps } from "../screens";
import { DataTable } from "../table/DataTable";
import { columnsOf } from "../table/features";
import { useQueryState } from "../useQueryState";
import { categoryLabel } from "./productMeta";
import { isLow, type StockLevel, type StockRow, stockFilters, useStockRows } from "./useStockRows";

const text = adminPage.stock;
const head = text.columns;
const [allTab] = text.tabs;
const tones: Record<StockLevel, Tone> = { ok: "ok", low: "warn", partial: "sale", out: "sale" };

type SetStock = (id: string, color: string, size: string, count: number) => void;

const helper = columnsOf<StockRow>();
const stockColumns = (setStock: SetStock) =>
  helper.columns([
    helper.accessor((item) => item.product.name, {
      id: "product",
      header: head.product,
      enableSorting: true,
      cell: ({ row }) => {
        const { product, variant } = row.original;
        return (
          <span className="flex items-center gap-3">
            <Thumb id={product.id} color={variant.color} className="w-10" />
            <span className="grid gap-0.5">
              <span className="font-medium">{product.name}</span>
              <span className="text-xs text-muted-foreground">
                {variant.color}　{categoryLabel(product.category)}
              </span>
            </span>
          </span>
        );
      },
    }),
    helper.accessor((item) => priceOf(item.product), {
      id: "price",
      header: head.price,
      enableSorting: true,
      meta: { align: "end", hideBelow: "xl" },
      cell: ({ getValue }) => <span className="font-en">{yen(getValue())}</span>,
    }),
    helper.display({
      id: "sizes",
      header: head.sizes,
      cell: ({ row }) => {
        const { product, variant, left } = row.original;
        return (
          <span className="flex flex-wrap gap-2">
            {product.sizes.map((size, i) => (
              <span key={size} className="grid justify-items-center gap-1">
                <span className="font-en text-xs text-muted-foreground" aria-hidden="true">
                  {size}
                </span>
                <CommitInput
                  className="h-8 w-16 text-center font-en tabular-nums aria-invalid:border-destructive data-low:border-received-edge"
                  type="number"
                  min={0}
                  value={left[i]}
                  aria-invalid={left[i] === 0 || undefined}
                  data-low={isLow(left[i]) || undefined}
                  aria-label={text.stockLabel(product.name, size)}
                  onCommit={(value) => {
                    setStock(product.id, variant.color, size, Math.max(0, Number(value) || 0));
                    toast.success(text.saved);
                  }}
                />
              </span>
            ))}
          </span>
        );
      },
    }),
    helper.accessor("total", {
      header: head.total,
      enableSorting: true,
      meta: { align: "end" },
      cell: ({ getValue }) => <span className="font-en">{getValue()}</span>,
    }),
    helper.accessor("level", {
      header: head.status,
      cell: ({ getValue }) => (
        <StatusBadge tone={tones[getValue()]}>{text.status[getValue()]}</StatusBadge>
      ),
    }),
  ]);

export function Stock({ title }: ScreenProps) {
  const [filter, setFilter] = useQueryState("stock");
  const [category, setCategory] = useQueryState("category");
  const [query, setQuery] = useQueryState("q");
  const { rows, setStock } = useStockRows(category, query);
  const active = filter in stockFilters ? filter : allTab.id;
  const shown = rows.filter((item) => stockFilters[active](item.left));
  const productCount = new Set(shown.map((item) => item.product.id)).size;
  const skuCount = shown.reduce((sum, item) => sum + item.left.length, 0);

  return (
    <>
      <PageHeader title={title} description={text.hint} />
      <Panel flush>
        <div className="px-4 pt-3">
          <CountTabs
            items={text.tabs.map((item) => ({
              ...item,
              count: rows.filter((row) => stockFilters[item.id](row.left)).length,
            }))}
            value={active}
            label={text.tabsLabel}
            onChange={(id) => setFilter(id === allTab.id ? "" : id)}
          />
        </div>
        <Toolbar>
          <SearchInput
            value={query}
            onChange={setQuery}
            label={text.search}
            className="flex-1 max-md:basis-full"
          />
          <FilterSelect
            value={category}
            onChange={setCategory}
            label={text.allCategories}
            allLabel={text.allCategories}
            options={categories.map((item) => ({ value: item.id, label: item.name }))}
          />
          <span className="ml-auto font-en text-sm text-muted-foreground tabular-nums max-md:ml-0">
            {text.count(productCount, skuCount)}
          </span>
        </Toolbar>
        <DataTable
          columns={stockColumns(setStock)}
          data={shown}
          rowId={(item) => item.id}
          empty={text.empty}
        />
      </Panel>
    </>
  );
}
