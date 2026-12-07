import { DownloadIcon } from "lucide-react";
import { Button } from "../../components/ui/button";
import { TableCell, TableRow } from "../../components/ui/table";
import { officeCommon } from "../../content/office/nav";
import { reportsPage } from "../../content/office/reports";
import { cn } from "../../lib/utils";
import { yen } from "../../store/pricing";
import { TrendChart } from "../charts/TrendChart";
import { BarList } from "../common/BarList";
import { Page } from "../page/Page";
import { PageActionBar } from "../page/PageActionBar";
import { PageBlock } from "../page/PageBlock";
import { PageTitle } from "../page/PageTitle";
import { StatCard } from "../page/StatCard";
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
      <TableCell className="h-12 pl-6">{row.day}</TableCell>
      <TableCell className="text-right tabular-nums">{row.orders}</TableCell>
      <TableCell className="text-right tabular-nums max-xl:hidden">{row.units}</TableCell>
      {amounts.map((key) => (
        <TableCell
          key={key}
          className={cn("text-right font-en tabular-nums last:pr-6", footerHidden[key])}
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
          <StatCard
            label={k.gross}
            value={compactYen(kpis.gross.value)}
            delta={{ value: kpis.gross.delta }}
          />
          <StatCard
            label={k.net}
            value={compactYen(kpis.net.value)}
            delta={{ value: kpis.net.delta }}
          />
          <StatCard
            label={k.orders}
            value={kpis.orders.value}
            delta={{ value: kpis.orders.delta }}
          />
          <StatCard
            label={k.average}
            value={yen(kpis.average.value)}
            delta={{ value: kpis.average.delta }}
          />
          <StatCard label={k.discount} value={yen(kpis.discount)} />
          <StatCard label={k.refund} value={yen(kpis.refund)} />
        </div>
        <p className="text-xs text-muted-foreground">
          {reportsPage.compare}
          {text.netNote}
        </p>
      </div>
      <PageBlock title={text.chart}>
        <TrendChart
          data={report.trend}
          labels={{ now: text.chartNow, before: text.chartBefore }}
          format={yen}
          axis={compactYen}
          label={text.chart}
        />
      </PageBlock>
      <div className="grid grid-cols-two gap-4 max-md:grid-cols-one">
        <PageBlock title={text.byPay}>
          <BarList rows={report.byPay.map((row) => ({ ...row, display: yen(row.value) }))} />
        </PageBlock>
        <PageBlock title={text.byChannel}>
          <BarList rows={report.byChannel.map((row) => ({ ...row, display: yen(row.value) }))} />
        </PageBlock>
      </div>
      <DataTable
        title={text.table}
        actions={
          <Button variant="outline" size="sm" onClick={report.exportCsv}>
            <DownloadIcon />
            {reportsPage.csv}
          </Button>
        }
        columns={columns}
        data={report.daily}
        rowId={(row) => row.day}
        empty={reportsPage.products.none}
        sorting={[{ id: "day", desc: true }]}
        footer={<Totals row={report.totals} />}
      />
    </>
  );
}

export function SalesReport({ title }: ScreenProps) {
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
