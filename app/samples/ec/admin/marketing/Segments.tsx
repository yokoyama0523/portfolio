import { DownloadIcon, MailPlusIcon } from "lucide-react";
import { Link } from "react-router";
import { Button } from "../../components/ui/button";
import { marketingPage } from "../../content/office/marketing";
import { paths } from "../../content/paths";
import { PageHeader } from "../common/PageHeader";
import { Panel } from "../common/Panel";
import type { ScreenProps } from "../screens";
import { ratio } from "../stats";
import { DataTable } from "../table/DataTable";
import { columnsOf } from "../table/features";
import { useNow } from "../useNow";
import { type SegmentRow, useSegments } from "./useSegments";

const text = marketingPage.segments;
const head = text.columns;

type Export = (row: SegmentRow) => void;

const helper = columnsOf<SegmentRow>();
const segmentColumns = (total: number, exportCsv: Export) =>
  helper.columns([
    helper.accessor("name", {
      header: head.name,
      cell: ({ getValue }) => <span className="font-medium whitespace-nowrap">{getValue()}</span>,
    }),
    helper.accessor("rule", {
      header: head.rule,
      meta: { wrap: true },
      cell: ({ getValue }) => <span className="text-muted-foreground">{getValue()}</span>,
    }),
    helper.accessor((row) => row.list.length, {
      id: "count",
      header: head.count,
      enableSorting: true,
      sortDescFirst: true,
      meta: { align: "end" },
      cell: ({ getValue }) => text.people(getValue()),
    }),
    helper.accessor((row) => row.list.length, {
      id: "share",
      header: head.share,
      meta: { align: "end", hideBelow: "xl" },
      cell: ({ getValue }) => ratio(getValue(), total),
    }),
    helper.display({
      id: "actions",
      header: () => <span className="sr-only">{text.send}</span>,
      meta: { align: "end" },
      cell: ({ row }) => (
        <span className="flex justify-end gap-2">
          <Button
            variant="ghost"
            size="sm"
            aria-label={`${row.original.name} ${text.csv}`}
            onClick={() => exportCsv(row.original)}
          >
            <DownloadIcon />
            <span className="max-xl:sr-only">{text.csv}</span>
          </Button>
          <Button variant="outline" size="sm" asChild>
            <Link
              to={paths.admin("marketing", "compose", row.original.id)}
              aria-label={`${row.original.name} ${text.send}`}
            >
              <MailPlusIcon />
              {text.send}
            </Link>
          </Button>
        </span>
      ),
    }),
  ]);

function Board({ now }: { now: Date }) {
  const { rows, total, exportCsv } = useSegments(now);
  return (
    <>
      <Panel flush>
        <DataTable
          columns={segmentColumns(total, (row) => exportCsv(row.id, row.list))}
          data={rows}
          rowId={(row) => row.id}
          empty={text.total(0)}
          paginate={false}
        />
      </Panel>
      <p className="text-sm text-muted-foreground">{text.total(total)}</p>
    </>
  );
}

export function Segments({ title }: ScreenProps) {
  const now = useNow();
  return (
    <>
      <PageHeader title={title} description={text.lead} />
      {now && <Board now={now} />}
    </>
  );
}
