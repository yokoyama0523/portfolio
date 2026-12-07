import { DownloadIcon, PlusIcon } from "lucide-react";
import { Link } from "react-router";
import { toast } from "sonner";
import { Button } from "../../components/ui/button";
import { DropdownMenuItem } from "../../components/ui/dropdown-menu";
import { categories } from "../../content/catalog";
import { productsPage } from "../../content/office/products";
import { paths } from "../../content/paths";
import { yen } from "../../store/pricing";
import { CountTabs } from "../common/CountTabs";
import { RowLink } from "../common/RowLink";
import { StatusBadge } from "../common/StatusBadge";
import { Thumb } from "../common/Thumb";
import { Page } from "../page/Page";
import { PageActionBar } from "../page/PageActionBar";
import { PageTitle } from "../page/PageTitle";
import type { ScreenProps } from "../screens";
import { dateStamp } from "../stats";
import { DataTable } from "../table/DataTable";
import { DataTableFacetedFilter } from "../table/DataTableFacetedFilter";
import { columnsOf } from "../table/features";
import { useQueryList } from "../useQueryList";
import { useQueryState } from "../useQueryState";
import { categoryLabel, marginOf, productStatusTone } from "./productMeta";
import { type ProductRow, useProductRows } from "./useProductRows";

const text = productsPage.list;
const head = text.columns;
const ALL = "all";
const bulkStatuses = ["active", "hidden"] as const;

const helper = columnsOf<ProductRow>();
const columns = helper.columns([
  helper.accessor((item) => item.meta.name, {
    id: "product",
    header: head.product,
    enableSorting: true,
    meta: { wrap: true },
    cell: ({ row }) => {
      const item = row.original;
      return (
        <span className="flex min-w-48 items-center gap-3">
          <Thumb id={item.id} />
          <span className="grid min-w-0">
            <RowLink
              className="line-clamp-2 whitespace-normal"
              to={paths.admin("products", "edit", item.id)}
            >
              {item.meta.name}
            </RowLink>
            <span className="text-xs text-muted-foreground">
              <span className="font-en">{item.meta.code}</span>
              {item.product &&
                `　${text.colors(item.product.variants.length)}　${text.skus(item.skus)}`}
            </span>
            <StatusBadge
              tone={productStatusTone[item.meta.status]}
              className="mt-1 justify-self-start md:hidden"
            >
              {productsPage.status[item.meta.status]}
            </StatusBadge>
          </span>
        </span>
      );
    },
  }),
  helper.accessor((item) => item.meta.category, {
    id: "category",
    header: head.category,
    meta: { hideBelow: "xl" },
    cell: ({ getValue }) => <span className="whitespace-nowrap">{categoryLabel(getValue())}</span>,
  }),
  helper.accessor((item) => item.meta.price, {
    id: "price",
    header: head.price,
    enableSorting: true,
    meta: { align: "end" },
    cell: ({ getValue }) => <span className="font-en">{yen(getValue())}</span>,
  }),
  helper.accessor((item) => marginOf(item.meta), {
    id: "margin",
    header: head.margin,
    enableSorting: true,
    meta: { align: "end", hideBelow: "xl" },
    cell: ({ getValue }) => <span className="font-en">{getValue()}%</span>,
  }),
  helper.accessor("units", {
    header: head.stock,
    enableSorting: true,
    meta: { align: "end", hideBelow: "md" },
    cell: ({ row }) => (
      <span className="grid whitespace-nowrap">
        {text.units(row.original.units)}
        {row.original.out > 0 && (
          <span className="text-xs text-sale">{productsPage.stockOut(row.original.out)}</span>
        )}
      </span>
    ),
  }),
  helper.accessor((item) => item.meta.status, {
    id: "status",
    header: head.status,
    meta: { hideBelow: "md" },
    cell: ({ getValue }) => (
      <StatusBadge tone={productStatusTone[getValue()]}>
        {productsPage.status[getValue()]}
      </StatusBadge>
    ),
  }),
  helper.accessor((item) => item.meta.updated, {
    id: "updated",
    header: head.updated,
    enableSorting: true,
    sortDescFirst: true,
    meta: { hideBelow: "xl" },
    cell: ({ getValue }) => (
      <span className="font-en whitespace-nowrap text-muted-foreground tabular-nums">
        {dateStamp(getValue())}
      </span>
    ),
  }),
]);

export function ProductList({ title }: ScreenProps) {
  const { rows, setStatus, exportCsv } = useProductRows();
  const [status, setTab] = useQueryState("status");
  const [category, setCategory] = useQueryList("category");
  const [query, setQuery] = useQueryState("q");
  const keyword = query.trim().toLowerCase();
  const matched = rows.filter(
    (item) =>
      (!category.length || category.includes(item.meta.category)) &&
      (!keyword || `${item.meta.name}${item.meta.code}`.toLowerCase().includes(keyword)),
  );
  const shown = matched.filter((item) => !status || item.meta.status === status);
  const tabs = text.tabs.map((item) => ({
    id: item.id || ALL,
    label: item.label,
    count: matched.filter((row) => !item.id || row.meta.status === item.id).length,
  }));

  return (
    <Page>
      <PageTitle>{title}</PageTitle>
      <PageActionBar
        menu={
          <DropdownMenuItem onSelect={() => exportCsv(shown)}>
            <DownloadIcon />
            {text.csv}
          </DropdownMenuItem>
        }
      >
        <Button asChild>
          <Link to={paths.admin("products", "edit")}>
            <PlusIcon />
            {text.create}
          </Link>
        </Button>
      </PageActionBar>
      <DataTable
        columns={columns}
        data={shown}
        rowId={(item) => item.id}
        empty={text.empty}
        views={
          <CountTabs
            items={tabs}
            value={status || ALL}
            label={title}
            onChange={(id) => setTab(id === ALL ? "" : id)}
          />
        }
        search={{ value: query, onChange: setQuery, label: text.search }}
        filters={
          <DataTableFacetedFilter
            title={head.category}
            value={category}
            onChange={setCategory}
            options={categories.map((item) => ({
              value: item.id,
              label: item.ja,
              count: rows.filter((row) => row.meta.category === item.id).length,
            }))}
          />
        }
        filtered={Boolean(category.length || query)}
        onClearFilters={() => {
          setCategory([]);
          setQuery("");
        }}
        selectable={(item) => item.meta.name}
        bulk={(picked, clear) =>
          bulkStatuses.map((next) => (
            <Button
              key={next}
              variant="outline"
              size="sm"
              onClick={() => {
                setStatus(
                  picked.map((item) => item.id),
                  next,
                );
                toast.success(text.bulkDone(picked.length, productsPage.status[next]));
                clear();
              }}
            >
              {text.bulk[next]}
            </Button>
          ))
        }
      />
    </Page>
  );
}
