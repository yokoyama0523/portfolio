import { reportsPage } from "../../content/office/reports";
import { paths } from "../../content/paths";
import { yen } from "../../store/pricing";
import { BarList } from "../common/BarList";
import { Person } from "../common/Person";
import { RowLink } from "../common/RowLink";
import { Page } from "../page/Page";
import { PageActionBar } from "../page/PageActionBar";
import { PageBlock } from "../page/PageBlock";
import { PageTitle } from "../page/PageTitle";
import { StatCard } from "../page/StatCard";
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
      <div className="grid grid-cols-kpi gap-4">
        <StatCard label={text.kpis.buyers} value={kpis.buyers} />
        <StatCard label={text.kpis.fresh} value={kpis.fresh} />
        <StatCard label={text.kpis.repeat} value={kpis.repeat} />
        <StatCard label={text.kpis.members} value={ratio(kpis.memberOrders, kpis.orders)} />
      </div>
      <div className="grid grid-cols-two gap-4 max-md:grid-cols-one">
        <PageBlock title={text.byPref}>
          <BarList rows={withYen(report.byPref)} />
        </PageBlock>
        <div className="grid content-start gap-4">
          <PageBlock title={text.byRank}>
            <BarList rows={withYen(report.byRank)} />
          </PageBlock>
          <PageBlock title={text.newVsRepeat}>
            <BarList
              rows={withYen([
                { id: "fresh", label: text.fresh, value: report.split.fresh },
                { id: "repeat", label: text.repeat, value: report.split.repeat },
              ])}
            />
          </PageBlock>
        </div>
      </div>
      <DataTable
        title={text.top}
        columns={columns}
        data={report.top}
        rowId={(row) => row.email}
        empty={text.none}
        paginate={false}
      />
    </>
  );
}

export function CustomerReport({ title }: ScreenProps) {
  const now = useNow();
  const range = useRange();
  return (
    <Page>
      <PageTitle>{title}</PageTitle>
      <PageActionBar>
        <RangePicker value={range.id} onChange={range.set} />
      </PageActionBar>
      {now && <Report now={now} days={range.days} />}
    </Page>
  );
}
