import { Button } from "../../components/ui/button";
import { adminPage } from "../../content/admin";
import { fromYmd, jpDate } from "../../lib/dates";
import type { Reservation } from "../../store/clinic";
import { MiniTag } from "../common/MiniTag";
import { StatusBadge } from "../common/StatusBadge";
import { statusTone } from "../common/statusTone";
import { columnsOf } from "../table/features";

const head = adminPage.list.columns;
const helper = columnsOf<Reservation>();

export const reservationColumns = (onOpen: (id: string) => void) =>
  helper.columns([
    helper.accessor((r) => `${r.date} ${r.time.padStart(5, "0")}`, {
      id: "when",
      header: head.when,
      enableSorting: true,
      cell: ({ row }) => (
        <Button
          variant="link"
          className="h-auto p-0 font-normal whitespace-nowrap"
          onClick={() => onOpen(row.original.id)}
        >
          {jpDate(fromYmd(row.original.date))}
          <span className="tabular-nums">{row.original.time}</span>
        </Button>
      ),
    }),
    helper.accessor("kana", {
      header: head.name,
      enableSorting: true,
      cell: ({ row }) => (
        <span className="grid">
          <b className="font-medium">{row.original.name}</b>
          <small className="text-xs text-muted-foreground tabular-nums">{row.original.tel}</small>
        </span>
      ),
    }),
    helper.accessor("menu", { header: head.menu }),
    helper.accessor("kind", {
      header: head.kind,
      cell: ({ getValue }) =>
        getValue() === "初診" ? <MiniTag alert>{getValue()}</MiniTag> : null,
    }),
    helper.accessor("source", {
      header: head.source,
      cell: ({ getValue }) => adminPage.source[getValue()],
    }),
    helper.accessor("status", {
      header: head.status,
      cell: ({ getValue }) => (
        <StatusBadge tone={statusTone[getValue()]}>{adminPage.status[getValue()]}</StatusBadge>
      ),
    }),
  ]);
