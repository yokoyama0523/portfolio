import { DownloadIcon } from "lucide-react";
import { Button } from "../../components/ui/button";
import { reportsPage } from "../../content/office/reports";
import { paths } from "../../content/paths";
import { yen } from "../../store/pricing";
import { BarsChart } from "../charts/BarsChart";
import { BarList } from "../common/BarList";
import { RowLink } from "../common/RowLink";
import { Thumb } from "../common/Thumb";
import { Page } from "../page/Page";
import { PageActionBar } from "../page/PageActionBar";
import { PageBlock } from "../page/PageBlock";
import { PageTitle } from "../page/PageTitle";
import type { ScreenProps } from "../screens";
import { DataTable } from "../table/DataTable";
import { columnsOf } from "../table/features";
import { useNow } from "../useNow";
import { RangePicker } from "./RangePicker";
import { type ProductRank, useProductReport } from "./useProductReport";
import { useRange } from "./useRange";

const text = reportsPage.products;
const head = text.columns;
const percent = (value: number) => `${(value * 100).toFixed(1)}%`;

const helper = columnsOf<ProductRank>();
const columns = helper.columns([
  helper.accessor("rank", {
    header: head.rank,
    enableSorting: true,
    cell: ({ getValue }) => (
      <span className="font-en text-muted-foreground tabular-nums">{getValue()}</span>
    ),
  }),
  helper.accessor("name", {
    header: head.product,
    enableSorting: true,
    cell: ({ row, getValue }) => (
      <span className="flex items-center gap-3">
        <Thumb id={row.original.id} className="w-7" />
        <RowLink to={paths.admin("products", "edit", row.original.id)}>{getValue()}</RowLink>
      </span>
    ),
  }),
  helper.accessor("units", { header: head.units, enableSorting: true, meta: { align: "end" } }),
  helper.accessor("sales", {
    header: head.sales,
    enableSorting: true,
    meta: { align: "end" },
    cell: ({ getValue }) => <span className="font-en">{yen(getValue())}</span>,
  }),
  helper.accessor("share", {
    header: head.share,
    meta: { align: "end", hideBelow: "xl" },
    cell: ({ getValue }) => percent(getValue()),
  }),
  helper.accessor("returns", {
    header: head.returns,
    enableSorting: true,
    meta: { align: "end" },
    cell: ({ getValue }) => (
      <span className={getValue() ? undefined : "text-muted-foreground"}>{getValue()}</span>
    ),
  }),
]);

function Report({ now, days }: { now: Date; days: number }) {
  const report = useProductReport(now, days);
  return (
    <>
      <DataTable
        title={text.ranking}
        actions={
          <Button variant="outline" size="sm" onClick={report.exportCsv}>
            <DownloadIcon />
            {reportsPage.csv}
          </Button>
        }
        columns={columns}
        data={report.ranking}
        rowId={(row) => row.id}
        empty={text.none}
      />
      <div className="grid grid-cols-two gap-4 max-md:grid-cols-one">
        <PageBlock title={text.byCategory}>
          <BarList rows={report.byCategory.map((row) => ({ ...row, display: yen(row.value) }))} />
        </PageBlock>
        <PageBlock title={text.bySize}>
          <BarsChart
            data={report.bySize}
            name={head.units}
            format={text.units}
            label={text.bySize}
          />
        </PageBlock>
      </div>
    </>
  );
}

export function ProductReport({ title }: ScreenProps) {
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
