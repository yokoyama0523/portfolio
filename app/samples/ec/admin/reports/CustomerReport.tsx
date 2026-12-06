import { reportsPage } from "../../content/office/reports";
import { paths } from "../../content/paths";
import { yen } from "../../store/pricing";
import { BarList } from "../common/BarList";
import { KpiCard } from "../common/KpiCard";
import { KpiGrid } from "../common/KpiGrid";
import { PageHeader } from "../common/PageHeader";
import { Panel } from "../common/Panel";
import { Person } from "../common/Person";
import { RowLink } from "../common/RowLink";
import type { ScreenProps } from "../screens";
import { compactYen, ratio } from "../stats";
import { DataTable } from "../table/DataTable";
import { columnsOf } from "../table/features";
import { useNow } from "../useNow";
import { RangePicker } from "./RangePicker";
import { type TopBuyer, useCustomerReport } from "./useCustomerReport";
import { useRange } from "./useRange";

const text = reportsPage.customers;
const head = text.columns;

const helper = columnsOf<TopBuyer>();
const columns = helper.columns([
  helper.accessor("name", {
    header: head.customer,
    cell: ({ row, getValue }) => (
      <RowLink className="font-normal" to={paths.admin("customers", "detail", row.original.email)}>
        <Person name={getValue()} />
      </RowLink>
    ),
  }),
  helper.accessor("orders", { header: head.orders, enableSorting: true, meta: { align: "end" } }),
  helper.accessor("sales", {
    header: head.sales,
    enableSorting: true,
    meta: { align: "end" },
    cell: ({ getValue }) => <span className="font-en">{yen(getValue())}</span>,
  }),
]);

const withYen = <T extends { value: number }>(rows: T[]) =>
  rows.map((row) => ({ ...row, display: compactYen(row.value) }));

function Report({ now, days }: { now: Date; days: number }) {
  const report = useCustomerReport(now, days);
  const { kpis } = report;
  return (
    <>
      <KpiGrid>
        <KpiCard label={text.kpis.buyers} value={kpis.buyers} />
        <KpiCard label={text.kpis.fresh} value={kpis.fresh} />
        <KpiCard label={text.kpis.repeat} value={kpis.repeat} />
        <KpiCard label={text.kpis.members} value={ratio(kpis.memberOrders, kpis.orders)} />
      </KpiGrid>
      <div className="grid grid-cols-two gap-4 max-md:grid-cols-one">
        <Panel title={text.byPref}>
          <BarList rows={withYen(report.byPref)} />
        </Panel>
        <div className="grid content-start gap-4">
          <Panel title={text.byRank}>
            <BarList rows={withYen(report.byRank)} />
          </Panel>
          <Panel title={text.newVsRepeat}>
            <BarList
              rows={withYen([
                { id: "fresh", label: text.fresh, value: report.split.fresh },
                { id: "repeat", label: text.repeat, value: report.split.repeat },
              ])}
            />
          </Panel>
        </div>
      </div>
      <Panel title={text.top} flush>
        <DataTable
          columns={columns}
          data={report.top}
          rowId={(row) => row.email}
          empty={text.none}
          paginate={false}
        />
      </Panel>
    </>
  );
}

export function CustomerReport({ title }: ScreenProps) {
  const now = useNow();
  const range = useRange();
  return (
    <>
      <PageHeader title={title} actions={<RangePicker value={range.id} onChange={range.set} />} />
      {now && <Report now={now} days={range.days} />}
    </>
  );
}
