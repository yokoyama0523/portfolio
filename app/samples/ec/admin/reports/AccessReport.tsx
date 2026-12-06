import { reportsPage } from "../../content/office/reports";
import { TrendChart } from "../charts/TrendChart";
import { BarList } from "../common/BarList";
import { DeltaBadge } from "../common/DeltaBadge";
import { KpiCard } from "../common/KpiCard";
import { KpiGrid } from "../common/KpiGrid";
import { PageHeader } from "../common/PageHeader";
import { Panel } from "../common/Panel";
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
        <KpiGrid>
          <KpiCard
            label={text.kpis.sessions}
            value={count(kpis.sessions.value)}
            note={<DeltaBadge value={kpis.sessions.delta} />}
          />
          <KpiCard label={text.kpis.users} value={count(kpis.users)} />
          <KpiCard label={text.kpis.cvr} value={ratio(kpis.placed, kpis.sessions.value)} />
          <KpiCard label={text.kpis.bounce} value={`${(kpis.bounce * 100).toFixed(1)}%`} />
        </KpiGrid>
        <p className="text-xs text-muted-foreground">
          {reportsPage.compare}
          {text.note}
        </p>
      </div>
      <Panel title={text.chart}>
        <TrendChart
          data={report.trend}
          labels={{ now: text.chartNow, before: text.chartBefore }}
          format={count}
          axis={count}
          label={text.chart}
        />
      </Panel>
      <div className="grid grid-cols-two gap-4 max-md:grid-cols-one">
        <Panel title={text.sources} flush>
          <DataTable
            columns={sourceColumns}
            data={report.sources}
            rowId={(row) => row.id}
            empty={reportsPage.products.none}
            paginate={false}
          />
        </Panel>
        <div className="grid content-start gap-4">
          <Panel title={text.devices}>
            <BarList
              rows={report.devices.map((row) => ({ ...row, display: percent(row.value) }))}
              max={1}
            />
          </Panel>
          <Panel title={text.funnel}>
            <BarList rows={report.funnel.map((row) => ({ ...row, display: count(row.value) }))} />
          </Panel>
        </div>
      </div>
      <Panel title={text.pages} flush>
        <DataTable
          columns={pageColumns}
          data={report.pages}
          rowId={(row) => row.path}
          empty={reportsPage.products.none}
          paginate={false}
        />
      </Panel>
    </>
  );
}

export function AccessReport({ title }: ScreenProps) {
  const now = useNow();
  const range = useRange();
  return (
    <>
      <PageHeader title={title} actions={<RangePicker value={range.id} onChange={range.set} />} />
      {now && <Report now={now} days={range.days} />}
    </>
  );
}
