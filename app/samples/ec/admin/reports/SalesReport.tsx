import { DownloadIcon } from "lucide-react";
import { Button } from "../../components/ui/button";
import { TableCell, TableRow } from "../../components/ui/table";
import { officeCommon } from "../../content/office/nav";
import { reportsPage } from "../../content/office/reports";
import { cn } from "../../lib/utils";
import { yen } from "../../store/pricing";
import { TrendChart } from "../charts/TrendChart";
import { BarList } from "../common/BarList";
import { DeltaBadge } from "../common/DeltaBadge";
import { KpiCard } from "../common/KpiCard";
import { PageHeader } from "../common/PageHeader";
import { Panel } from "../common/Panel";
import type { ScreenProps } from "../screens";
import { compactYen } from "../stats";
import { DataTable } from "../table/DataTable";
import { columnsOf } from "../table/features";
import { useNow } from "../useNow";
import { RangePicker } from "./RangePicker";
import { useRange } from "./useRange";
import { type SalesDay, useSalesReport } from "./useSalesReport";

const text = reportsPage.sales;
const head = text.columns;
const k = text.kpis;
const amounts = ["gross", "discount", "ship", "total"] as const;
const amountHidden = { gross: undefined, discount: "md", ship: "xl", total: undefined } as const;
const footerHidden = { gross: "", discount: "max-md:hidden", ship: "max-xl:hidden", total: "" };
const minus = (value: number) => (value ? `−${yen(value)}` : officeCommon.none);

const helper = columnsOf<SalesDay>();
const columns = helper.columns([
  helper.accessor("day", {
    header: head.day,
    enableSorting: true,
    sortDescFirst: true,
    cell: ({ getValue }) => (
      <span className="font-en whitespace-nowrap tabular-nums">
        {getValue().replace(/-/g, "/")}
      </span>
    ),
  }),
  helper.accessor("orders", {
    header: head.orders,
    enableSorting: true,
    meta: { align: "end" },
  }),
  helper.accessor("units", {
    header: head.units,
    enableSorting: true,
    meta: { align: "end", hideBelow: "xl" },
  }),
  ...amounts.map((key) =>
    helper.accessor(key, {
      header: head[key],
      enableSorting: true,
      meta: { align: "end", hideBelow: amountHidden[key] },
      cell: ({ getValue }) => (
        <span className="font-en">{key === "discount" ? minus(getValue()) : yen(getValue())}</span>
      ),
    }),
  ),
]);

function Totals({ row }: { row: SalesDay }) {
  return (
    <TableRow className="font-medium">
      <TableCell className="px-4">{row.day}</TableCell>
      <TableCell className="px-4 text-right tabular-nums">{row.orders}</TableCell>
      <TableCell className="px-4 text-right tabular-nums max-xl:hidden">{row.units}</TableCell>
      {amounts.map((key) => (
        <TableCell
          key={key}
          className={cn("px-4 text-right font-en tabular-nums", footerHidden[key])}
        >
          {key === "discount" ? minus(row[key]) : yen(row[key])}
        </TableCell>
      ))}
    </TableRow>
  );
}

function Report({ now, days }: { now: Date; days: number }) {
  const report = useSalesReport(now, days);
  const { kpis } = report;
  return (
    <>
      <div className="grid gap-2">
        <div className="grid grid-cols-three gap-4 max-md:grid-cols-two">
          <KpiCard
            label={k.gross}
            value={compactYen(kpis.gross.value)}
            note={<DeltaBadge value={kpis.gross.delta} />}
          />
          <KpiCard
            label={k.net}
            value={compactYen(kpis.net.value)}
            note={<DeltaBadge value={kpis.net.delta} />}
          />
          <KpiCard
            label={k.orders}
            value={kpis.orders.value}
            note={<DeltaBadge value={kpis.orders.delta} />}
          />
          <KpiCard
            label={k.average}
            value={yen(kpis.average.value)}
            note={<DeltaBadge value={kpis.average.delta} />}
          />
          <KpiCard label={k.discount} value={yen(kpis.discount)} />
          <KpiCard label={k.refund} value={yen(kpis.refund)} />
        </div>
        <p className="text-xs text-muted-foreground">
          {reportsPage.compare}
          {text.netNote}
        </p>
      </div>
      <Panel title={text.chart}>
        <TrendChart
          data={report.trend}
          labels={{ now: text.chartNow, before: text.chartBefore }}
          format={yen}
          axis={compactYen}
          label={text.chart}
        />
      </Panel>
      <div className="grid grid-cols-two gap-4 max-md:grid-cols-one">
        <Panel title={text.byPay}>
          <BarList rows={report.byPay.map((row) => ({ ...row, display: yen(row.value) }))} />
        </Panel>
        <Panel title={text.byChannel}>
          <BarList rows={report.byChannel.map((row) => ({ ...row, display: yen(row.value) }))} />
        </Panel>
      </div>
      <Panel
        title={text.table}
        flush
        action={
          <Button variant="outline" size="sm" onClick={report.exportCsv}>
            <DownloadIcon />
            {reportsPage.csv}
          </Button>
        }
      >
        <DataTable
          columns={columns}
          data={report.daily}
          rowId={(row) => row.day}
          empty={reportsPage.products.none}
          sorting={[{ id: "day", desc: true }]}
          footer={<Totals row={report.totals} />}
        />
      </Panel>
    </>
  );
}

export function SalesReport({ title }: ScreenProps) {
  const now = useNow();
  const range = useRange();
  return (
    <>
      <PageHeader title={title} actions={<RangePicker value={range.id} onChange={range.set} />} />
      {now && <Report now={now} days={range.days} />}
    </>
  );
}
