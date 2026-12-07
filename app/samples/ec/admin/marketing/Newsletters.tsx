import { PlusIcon } from "lucide-react";
import { Link } from "react-router";
import { Button } from "../../components/ui/button";
import { marketingPage } from "../../content/office/marketing";
import { paths } from "../../content/paths";
import type { Newsletter } from "../../store/office/types";
import { yen } from "../../store/pricing";
import { CountTabs } from "../common/CountTabs";
import { KpiCard } from "../common/KpiCard";
import { KpiGrid } from "../common/KpiGrid";
import { PageHeader } from "../common/PageHeader";
import { Panel } from "../common/Panel";
import { RowLink } from "../common/RowLink";
import { StatusBadge } from "../common/StatusBadge";
import type { ScreenProps } from "../screens";
import { ratio, timeStamp } from "../stats";
import { DataTable } from "../table/DataTable";
import { columnsOf } from "../table/features";
import { useNow } from "../useNow";
import { useQueryState } from "../useQueryState";
import { newsletterTone, segmentName, useNewsletters } from "./useNewsletters";

const text = marketingPage.newsletters;
const head = text.columns;
const ALL = "all";

const sentOnly = (letter: Newsletter, value: string) =>
  letter.status === "sent" ? value : text.none;

const helper = columnsOf<Newsletter>();
const columns = helper.columns([
  helper.accessor("subject", {
    header: head.subject,
    meta: { wrap: true },
    cell: ({ row, getValue }) => (
      <RowLink
        className="inline-block min-w-52 whitespace-normal"
        to={paths.admin("marketing", "newsletter", row.original.id)}
      >
        {getValue()}
      </RowLink>
    ),
  }),
  helper.accessor("segment", {
    header: head.segment,
    meta: { hideBelow: "xl" },
    cell: ({ getValue }) => <span className="whitespace-nowrap">{segmentName(getValue())}</span>,
  }),
  helper.accessor("at", {
    header: head.at,
    enableSorting: true,
    sortDescFirst: true,
    meta: { hideBelow: "md" },
    cell: ({ row, getValue }) => (
      <span className="font-en whitespace-nowrap text-muted-foreground tabular-nums">
        {row.original.status === "draft" ? text.none : timeStamp(getValue())}
      </span>
    ),
  }),
  helper.accessor("recipients", {
    header: head.recipients,
    enableSorting: true,
    meta: { align: "end", hideBelow: "xl" },
    cell: ({ row, getValue }) => sentOnly(row.original, text.people(getValue())),
  }),
  helper.accessor((letter) => (letter.recipients ? letter.opens / letter.recipients : 0), {
    id: "open",
    header: head.open,
    enableSorting: true,
    meta: { align: "end", hideBelow: "xl" },
    cell: ({ row }) => sentOnly(row.original, ratio(row.original.opens, row.original.recipients)),
  }),
  helper.accessor((letter) => (letter.recipients ? letter.clicks / letter.recipients : 0), {
    id: "click",
    header: head.click,
    enableSorting: true,
    meta: { align: "end", hideBelow: "2xl" },
    cell: ({ row }) => sentOnly(row.original, ratio(row.original.clicks, row.original.recipients)),
  }),
  helper.accessor("sales", {
    header: head.sales,
    enableSorting: true,
    meta: { align: "end", hideBelow: "md" },
    cell: ({ getValue }) =>
      getValue() ? <span className="font-en">{yen(getValue())}</span> : text.none,
  }),
  helper.accessor("status", {
    header: head.status,
    cell: ({ getValue }) => (
      <StatusBadge tone={newsletterTone[getValue()]}>{text.status[getValue()]}</StatusBadge>
    ),
  }),
]);

function Board({ now }: { now: Date }) {
  const { letters, stats } = useNewsletters(now);
  const [status, setStatus] = useQueryState("status");
  const rows = letters.filter((item) => !status || item.status === status);
  const tabs = text.tabs.map((item) => ({
    id: item.id || ALL,
    label: item.label,
    count: letters.filter((letter) => !item.id || letter.status === item.id).length,
  }));
  return (
    <>
      <KpiGrid>
        <KpiCard label={text.stats.subscribers} value={text.people(stats.subscribers)} />
        <KpiCard label={text.stats.open} value={ratio(stats.opens, stats.recipients)} />
        <KpiCard label={text.stats.sales} value={yen(stats.sales)} />
      </KpiGrid>
      <Panel flush>
        <div className="border-b px-4 py-3">
          <CountTabs
            items={tabs}
            value={status || ALL}
            label={text.lead}
            onChange={(id) => setStatus(id === ALL ? "" : id)}
          />
        </div>
        <DataTable columns={columns} data={rows} rowId={(letter) => letter.id} empty={text.empty} />
      </Panel>
    </>
  );
}

export function Newsletters({ title }: ScreenProps) {
  const now = useNow();
  return (
    <>
      <PageHeader
        title={title}
        description={text.lead}
        actions={
          <Button asChild>
            <Link to={paths.admin("marketing", "newsletter")}>
              <PlusIcon />
              {text.create}
            </Link>
          </Button>
        }
      />
      {now && <Board now={now} />}
    </>
  );
}
