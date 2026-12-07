import { adminPage } from "../../content/admin";
import { paths } from "../../content/paths";
import { dateTime, shortDayAt } from "../../lib/dates";
import type { Visit } from "../../store/office";
import { ClientCell } from "../common/ClientCell";
import { OwnerName } from "../common/OwnerName";
import { RowLink } from "../common/RowLink";
import { StatusBadge } from "../common/StatusBadge";
import { columnsOf } from "../table/features";

const text = adminPage.visits;
const column = columnsOf<Visit>();

export const visitColumns = column.columns([
  column.accessor("id", {
    header: text.columns.id,
    enableSorting: true,
    sortFn: "alphanumeric",
    cell: ({ row }) => (
      <span className="grid justify-items-start gap-1">
        <RowLink to={paths.admin("visits", row.original.id)} id={row.original.id} />
        <span className="sm:hidden">
          <StatusBadge kind="visits" status={row.original.status} />
        </span>
      </span>
    ),
  }),
  column.accessor((row) => row.client.company, {
    id: "client",
    header: text.columns.client,
    cell: ({ row }) => <ClientCell client={row.original.client} />,
  }),
  column.accessor("date", {
    header: text.columns.date,
    enableSorting: true,
    sortFn: "text",
    cell: ({ row }) => (
      <span className="font-medium whitespace-nowrap tabular-nums">
        {shortDayAt(row.original.date, row.original.time)}
      </span>
    ),
  }),
  column.accessor("people", {
    header: text.columns.people,
    meta: { hideBelow: "md" },
  }),
  column.accessor((row) => row.interests.join("、"), {
    id: "interests",
    header: text.columns.interests,
    meta: { hideBelow: "xl" },
    cell: ({ getValue }) => (
      <span className="block max-w-60 truncate text-muted-foreground">{getValue()}</span>
    ),
  }),
  column.accessor("owner", {
    header: text.columns.owner,
    meta: { hideBelow: "lg" },
    cell: ({ row }) => <OwnerName id={row.original.owner} />,
  }),
  column.accessor("status", {
    header: text.columns.status,
    meta: { hideBelow: "sm" },
    cell: ({ row }) => <StatusBadge kind="visits" status={row.original.status} />,
  }),
  column.accessor("receivedAt", {
    header: text.columns.receivedAt,
    enableSorting: true,
    sortFn: "text",
    meta: { hideBelow: "lg" },
    cell: ({ row }) => (
      <span className="text-muted-foreground tabular-nums">
        {dateTime(row.original.receivedAt)}
      </span>
    ),
  }),
]);
