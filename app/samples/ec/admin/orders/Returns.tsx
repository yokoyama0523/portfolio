import { officeCommon } from "../../content/office/nav";
import { ordersPage } from "../../content/office/orders";
import { paths } from "../../content/paths";
import type { ReturnRequest } from "../../store/office/types";
import { yen } from "../../store/pricing";
import { CountTabs } from "../common/CountTabs";
import { PageHeader } from "../common/PageHeader";
import { Panel } from "../common/Panel";
import { RowLink } from "../common/RowLink";
import { StatusBadge } from "../common/StatusBadge";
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
    cell: ({ getValue }) => (
      <RowLink className="font-en" to={paths.admin("orders", "returns", getValue())}>
        {getValue()}
      </RowLink>
    ),
  }),
  helper.accessor("at", {
    header: head.at,
    enableSorting: true,
    sortDescFirst: true,
    cell: ({ getValue }) => (
      <span className="font-en text-muted-foreground tabular-nums">{dateStamp(getValue())}</span>
    ),
  }),
  helper.accessor("name", { header: head.customer }),
  helper.accessor("kind", {
    header: head.kind,
    cell: ({ getValue }) => <span className="whitespace-nowrap">{text.kinds[getValue()]}</span>,
  }),
  helper.accessor("reason", {
    header: head.reason,
    cell: ({ getValue }) => (
      <span className="whitespace-nowrap text-muted-foreground">{reasonOf(getValue())}</span>
    ),
  }),
  helper.accessor("refund", {
    header: head.amount,
    enableSorting: true,
    meta: { align: "end" },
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
    <>
      <PageHeader title={title} description={text.lead} />
      <div className="grid grid-cols-page items-start gap-4 max-lg:grid-cols-one">
        <Panel flush>
          <div className="border-b px-4 py-3">
            <CountTabs
              items={tabs}
              value={status || ALL}
              label={title}
              onChange={(next) => setStatus(next === ALL ? "" : next)}
            />
          </div>
          <DataTable
            columns={columns}
            data={rows}
            rowId={(entry) => entry.id}
            empty={text.empty}
            pageSize={officeCommon.pageSizes[0]}
            active={selected?.id}
          />
        </Panel>
        {selected && <ReturnDetail key={`${selected.id}-${selected.status}`} entry={selected} />}
      </div>
    </>
  );
}
