import { reportsPage } from "../../content/office/reports";
import { TrendChart } from "../charts/TrendChart";
import { BarList } from "../common/BarList";
import { Page } from "../page/Page";
import { PageActionBar } from "../page/PageActionBar";
import { PageBlock } from "../page/PageBlock";
import { PageTitle } from "../page/PageTitle";
import { StatCard } from "../page/StatCard";
import type { ScreenProps } from "../screens";
import { ratio } from "../stats";
import { DataTable } from "../table/DataTable";
import { columnsOf } from "../table/features";
import { useNow } from "../useNow";
import { RangePicker } from "./RangePicker";
import { type PageRow, type SourceRow, useAccessReport } from "./useAccessReport";
import { useRange } from "./useRange";

const text = reportsPage.access;
const head = text.columns;
const count = (value: number) => value.toLocaleString("ja-JP");
const percent = (value: number) => `${Math.round(value * 100)}%`;

const sourceHelper = columnsOf<SourceRow>();
const sourceColumns = sourceHelper.columns([
  sourceHelper.accessor("label", {
    header: head.source,
    cell: ({ getValue }) => <span className="whitespace-nowrap">{getValue()}</span>,
  }),
  sourceHelper.accessor("visits", {
    header: head.sessions,
    enableSorting: true,
    meta: { align: "end" },
    cell: ({ getValue }) => count(getValue()),
  }),
  sourceHelper.accessor("orders", {
    header: head.orders,
    enableSorting: true,
    meta: { align: "end", hideBelow: "xl" },
  }),
  sourceHelper.accessor((row) => (row.visits ? row.orders / row.visits : 0), {
    id: "cvr",
    header: head.cvr,
    enableSorting: true,
    meta: { align: "end" },
    cell: ({ row }) => ratio(row.original.orders, row.original.visits),
  }),
]);

const pageHelper = columnsOf<PageRow>();
const pageColumns = pageHelper.columns([
  pageHelper.accessor("label", {
    header: head.page,
    cell: ({ row, getValue }) => (
      <span className="grid">
        {getValue()}
        <span className="font-en text-xs text-muted-foreground">{row.original.path}</span>
      </span>
    ),
  }),
  pageHelper.accessor("views", {
    header: head.views,
    enableSorting: true,
    meta: { align: "end" },
    cell: ({ getValue }) => count(getValue()),
  }),
]);

function Report({ now, days }: { now: Date; days: number }) {
  const report = useAccessReport(now, days);
  const { kpis } = report;
  return (
    <>
      <div className="grid gap-2">
        <div className="grid grid-cols-kpi gap-4">
          <StatCard
            label={text.kpis.sessions}
            value={count(kpis.sessions.value)}
            delta={{ value: kpis.sessions.delta }}
          />
          <StatCard label={text.kpis.users} value={count(kpis.users)} />
          <StatCard label={text.kpis.cvr} value={ratio(kpis.placed, kpis.sessions.value)} />
          <StatCard label={text.kpis.bounce} value={`${(kpis.bounce * 100).toFixed(1)}%`} />
        </div>
        <p className="text-xs text-muted-foreground">
          {reportsPage.compare}
          {text.note}
        </p>
      </div>
      <PageBlock title={text.chart}>
        <TrendChart
          data={report.trend}
          labels={{ now: text.chartNow, before: text.chartBefore }}
          format={count}
          axis={count}
          label={text.chart}
        />
      </PageBlock>
      <div className="grid grid-cols-two gap-4 max-md:grid-cols-one">
        <DataTable
          title={text.sources}
          columns={sourceColumns}
          data={report.sources}
          rowId={(row) => row.id}
          empty={reportsPage.products.none}
          paginate={false}
        />
        <div className="grid content-start gap-4">
          <PageBlock title={text.devices}>
            <BarList
              rows={report.devices.map((row) => ({ ...row, display: percent(row.value) }))}
              max={1}
            />
          </PageBlock>
          <PageBlock title={text.funnel}>
            <BarList rows={report.funnel.map((row) => ({ ...row, display: count(row.value) }))} />
          </PageBlock>
        </div>
      </div>
      <DataTable
        title={text.pages}
        columns={pageColumns}
        data={report.pages}
        rowId={(row) => row.path}
        empty={reportsPage.products.none}
        paginate={false}
      />
    </>
  );
}

export function AccessReport({ title }: ScreenProps) {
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
