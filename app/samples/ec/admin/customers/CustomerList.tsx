import { adminPage } from "../../content/admin";
import { customersPage } from "../../content/office/customers";
import { paths } from "../../content/paths";
import { yen } from "../../store/pricing";
import { CountTabs } from "../common/CountTabs";
import { KpiCard } from "../common/KpiCard";
import { KpiGrid } from "../common/KpiGrid";
import { PageHeader } from "../common/PageHeader";
import { Panel } from "../common/Panel";
import { Person } from "../common/Person";
import { RowLink } from "../common/RowLink";
import { SearchInput } from "../common/SearchInput";
import { StatusBadge } from "../common/StatusBadge";
import { Toolbar } from "../common/Toolbar";
import type { ScreenProps } from "../screens";
import { dateStamp } from "../stats";
import { DataTable } from "../table/DataTable";
import { columnsOf } from "../table/features";
import { useNow } from "../useNow";
import { useQueryState } from "../useQueryState";
import { type CustomerRow, customerTabs, useCustomerRows } from "./useCustomerRows";

const text = adminPage.customers;
const extra = customersPage.list;
const head = text.columns;
const ALL = "all";

const helper = columnsOf<CustomerRow>();
const columns = helper.columns([
  helper.accessor("name", {
    header: head.customer,
    enableSorting: true,
    cell: ({ row }) => (
      <RowLink className="font-normal" to={paths.admin("customers", "detail", row.original.email)}>
        <Person name={row.original.name} sub={row.original.email} />
      </RowLink>
    ),
  }),
  helper.accessor((item) => item.rank?.threshold ?? -1, {
    id: "rank",
    header: extra.rank,
    enableSorting: true,
    sortDescFirst: true,
    cell: ({ row }) =>
      row.original.rank ? (
        <StatusBadge tone={row.original.rank.id === "black" ? "ink" : "neutral"}>
          {row.original.rank.name}
        </StatusBadge>
      ) : (
        <span className="text-muted-foreground">{extra.guest}</span>
      ),
  }),
  helper.accessor("pref", {
    header: head.area,
    meta: { hideBelow: "md" },
    cell: ({ getValue }) => <span className="whitespace-nowrap">{getValue() || text.none}</span>,
  }),
  helper.accessor("since", {
    header: head.since,
    enableSorting: true,
    sortDescFirst: true,
    meta: { hideBelow: "xl" },
    cell: ({ getValue }) => (
      <span className="font-en whitespace-nowrap text-muted-foreground tabular-nums">
        {getValue() ? getValue().replace(/-/g, "/") : text.none}
      </span>
    ),
  }),
  helper.accessor("count", {
    header: head.orders,
    enableSorting: true,
    sortDescFirst: true,
    meta: { align: "end", hideBelow: "xl" },
    cell: ({ getValue }) => text.times(getValue()),
  }),
  helper.accessor("total", {
    header: head.total,
    enableSorting: true,
    sortDescFirst: true,
    meta: { align: "end", hideBelow: "md" },
    cell: ({ getValue }) => <span className="font-en">{yen(getValue())}</span>,
  }),
  helper.accessor("last", {
    header: head.last,
    enableSorting: true,
    sortDescFirst: true,
    meta: { hideBelow: "md" },
    cell: ({ getValue }) => (
      <span className="font-en whitespace-nowrap text-muted-foreground tabular-nums">
        {getValue() ? dateStamp(getValue()) : text.none}
      </span>
    ),
  }),
]);

function Board({ now }: { now: Date }) {
  const { rows, stats } = useCustomerRows(now);
  const [tab, setTab] = useQueryState("filter");
  const [query, setQuery] = useQueryState("q");
  const keyword = query.trim().toLowerCase();
  const matched = rows.filter(
    (item) =>
      !keyword ||
      `${item.name}${item.kana}${item.email}${item.pref}`.toLowerCase().includes(keyword),
  );
  const active = tab in customerTabs ? tab : ALL;
  const shown = matched.filter(customerTabs[active]);

  return (
    <>
      <KpiGrid>
        <KpiCard label={text.stats.count} value={text.people(stats.members)} />
        <KpiCard label={text.stats.repeat} value={`${stats.repeat}%`} />
        <KpiCard label={text.stats.average} value={yen(stats.average)} />
      </KpiGrid>
      <Panel flush>
        <div className="px-4 pt-3">
          <CountTabs
            items={extra.tabs.map((item) => ({
              id: item.id || ALL,
              label: item.label,
              count: matched.filter(customerTabs[item.id || ALL]).length,
            }))}
            value={active}
            label={text.search}
            onChange={(id) => setTab(id === ALL ? "" : id)}
          />
        </div>
        <Toolbar>
          <SearchInput value={query} onChange={setQuery} label={text.search} className="flex-1" />
        </Toolbar>
        <DataTable columns={columns} data={shown} rowId={(item) => item.email} empty={text.empty} />
      </Panel>
    </>
  );
}

export function CustomerList({ title }: ScreenProps) {
  const now = useNow();
  return (
    <>
      <PageHeader title={title} />
      {now && <Board now={now} />}
    </>
  );
}
