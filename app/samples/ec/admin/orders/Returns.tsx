import { officeCommon } from "../../content/office/nav";
import { ordersPage } from "../../content/office/orders";
import { paths } from "../../content/paths";
import type { ReturnRequest } from "../../store/office/types";
import { yen } from "../../store/pricing";
import { CountTabs } from "../common/CountTabs";
import { RowLink } from "../common/RowLink";
import { StatusBadge } from "../common/StatusBadge";
import { Page } from "../page/Page";
import { PageBlock } from "../page/PageBlock";
import { PageLayout } from "../page/PageLayout";
import { PageTitle } from "../page/PageTitle";
import type { ScreenProps } from "../screens";
import { dateStamp } from "../stats";
import { DataTable } from "../table/DataTable";
import { columnsOf } from "../table/features";
import { useQueryState } from "../useQueryState";
import { ReturnDetail } from "./ReturnDetail";
import { returnTone } from "./returnTone";
import { reasonOf, useReturns } from "./useReturns";

const text = ordersPage.returns;
const head = text.columns;
const ALL = "all";

const helper = columnsOf<ReturnRequest>();
const columns = helper.columns([
  helper.accessor("id", {
    header: head.id,
    enableSorting: true,
    cell: ({ row, getValue }) => (
      <span className="grid">
        <RowLink className="font-en" to={paths.admin("orders", "returns", getValue())}>
          {getValue()}
        </RowLink>
        <span className="font-en text-xs text-muted-foreground tabular-nums">
          {dateStamp(row.original.at)}
        </span>
      </span>
    ),
  }),
  helper.accessor("name", {
    header: head.customer,
    cell: ({ getValue }) => <span className="whitespace-nowrap">{getValue()}</span>,
  }),
  helper.accessor("kind", {
    header: head.kind,
    meta: { hideBelow: "md" },
    cell: ({ row, getValue }) => (
      <span className="grid whitespace-nowrap">
        {text.kinds[getValue()]}
        <span className="text-xs text-muted-foreground">{reasonOf(row.original.reason)}</span>
      </span>
    ),
  }),
  helper.accessor("refund", {
    header: head.amount,
    enableSorting: true,
    meta: { align: "end", hideBelow: "md" },
    cell: ({ getValue }) => <span className="font-en">{getValue() ? yen(getValue()) : "—"}</span>,
  }),
  helper.accessor("status", {
    header: head.status,
    cell: ({ getValue }) => (
      <StatusBadge tone={returnTone[getValue()]}>{text.status[getValue()]}</StatusBadge>
    ),
  }),
]);

export function Returns({ title, id }: ScreenProps) {
  const { all } = useReturns();
  const [status, setStatus] = useQueryState("status");
  const rows = all.filter((item) => !status || item.status === status);
  const selected = rows.find((item) => item.id === id) ?? rows[0];
  const tabs = text.tabs.map((item) => ({
    id: item.id || ALL,
    label: item.label,
    count: all.filter((entry) => !item.id || entry.status === item.id).length,
  }));

  return (
    <Page>
      <PageTitle>{title}</PageTitle>
      <PageLayout>
        <PageBlock column="main" layout="bare">
          <DataTable
            columns={columns}
            data={rows}
            rowId={(entry) => entry.id}
            empty={text.empty}
            views={
              <CountTabs
                items={tabs}
                value={status || ALL}
                label={title}
                onChange={(next) => setStatus(next === ALL ? "" : next)}
              />
            }
            viewOptions={false}
            pageSize={officeCommon.pageSizes[0]}
            active={selected?.id}
          />
        </PageBlock>
        {selected && (
          <PageBlock column="side" layout="bare">
            <ReturnDetail key={`${selected.id}-${selected.status}`} entry={selected} />
          </PageBlock>
        )}
      </PageLayout>
    </Page>
  );
}
