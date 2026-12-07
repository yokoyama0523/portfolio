import { adminPage } from "../../content/admin";
import { paths } from "../../content/paths";
import { dateTime } from "../../lib/dates";
import { yen } from "../../lib/format";
import { ClientCell } from "../common/ClientCell";
import { DeadlineText } from "../common/DeadlineText";
import { OwnerName } from "../common/OwnerName";
import { RowLink } from "../common/RowLink";
import { StatusBadge } from "../common/StatusBadge";
import { columnsOf } from "../table/features";
import type { QuoteRow } from "./useQuoteList";

const text = adminPage.quotes;
const column = columnsOf<QuoteRow>();

export const quoteColumns = column.columns([
  column.accessor((row) => row.quote.id, {
    id: "id",
    header: text.columns.id,
    enableSorting: true,
    sortFn: "alphanumeric",
    cell: ({ row }) => (
      <span className="grid justify-items-start gap-1">
        <RowLink to={paths.admin("quotes", row.original.quote.id)} id={row.original.quote.id} />
        <span className="sm:hidden">
          <StatusBadge kind="quotes" status={row.original.quote.status} />
        </span>
      </span>
    ),
  }),
  column.accessor((row) => row.quote.client.company, {
    id: "client",
    header: text.columns.client,
    cell: ({ row }) => <ClientCell client={row.original.quote.client} />,
  }),
  column.accessor((row) => row.quote.parts[0]?.name ?? "", {
    id: "parts",
    header: text.columns.parts,
    meta: { hideBelow: "xl" },
    cell: ({ row }) => {
      const { parts } = row.original.quote;
      return (
        <span className="block max-w-56 truncate text-muted-foreground">
          {parts.length ? text.partsMore(parts[0].name, parts.length - 1) : text.noParts}
        </span>
      );
    },
  }),
  column.accessor((row) => row.quote.receivedAt, {
    id: "receivedAt",
    header: text.columns.receivedAt,
    enableSorting: true,
    sortFn: "text",
    meta: { hideBelow: "lg" },
    cell: ({ row }) => (
      <span className="text-muted-foreground tabular-nums">
        {dateTime(row.original.quote.receivedAt)}
      </span>
    ),
  }),
  column.accessor((row) => (row.urgency === "done" ? Infinity : row.deadline.getTime()), {
    id: "deadline",
    header: text.columns.deadline,
    enableSorting: true,
    sortFn: "basic",
    cell: ({ row }) => (
      <DeadlineText
        urgency={row.original.urgency}
        deadline={row.original.deadline}
        left={row.original.left}
      />
    ),
  }),
  column.accessor((row) => row.quote.owner, {
    id: "owner",
    header: text.columns.owner,
    meta: { hideBelow: "lg" },
    cell: ({ row }) => <OwnerName id={row.original.quote.owner} />,
  }),
  column.accessor((row) => row.quote.status, {
    id: "status",
    header: text.columns.status,
    meta: { hideBelow: "sm" },
    cell: ({ row }) => <StatusBadge kind="quotes" status={row.original.quote.status} />,
  }),
  column.accessor((row) => row.quote.reply?.amount ?? -1, {
    id: "amount",
    header: text.columns.amount,
    enableSorting: true,
    sortFn: "basic",
    meta: { align: "end", hideBelow: "xl" },
    cell: ({ row }) => {
      const amount = row.original.quote.reply?.amount;
      return amount ? (
        yen(amount)
      ) : (
        <span className="text-muted-foreground">{adminPage.common.none}</span>
      );
    },
  }),
]);
