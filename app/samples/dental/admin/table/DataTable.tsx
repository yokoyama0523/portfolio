import { type RowData, type SortingState, useTable } from "@tanstack/react-table";
import { ArrowDown, ArrowUp, ChevronsUpDown } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "../../components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import { adminPage } from "../../content/admin";
import { cn } from "../../lib/utils";
import { DataTablePagination } from "./DataTablePagination";
import { adminTable, type Columns } from "./features";

type Props<T extends RowData> = {
  columns: Columns<T>;
  data: T[];
  rowId: (row: T) => string;
  empty: ReactNode;
  pageSize?: number;
  sorting?: SortingState;
  muted?: (row: T) => boolean;
};

const sortIcon = { asc: ArrowUp, desc: ArrowDown, none: ChevronsUpDown };

export function DataTable<T extends RowData>({
  columns,
  data,
  rowId,
  empty,
  pageSize = adminPage.table.pageSizes[1],
  sorting = [],
  muted,
}: Props<T>) {
  const table = useTable({
    features: adminTable,
    columns,
    data,
    getRowId: rowId,
    defaultColumn: { enableSorting: false },
    initialState: { sorting, pagination: { pageIndex: 0, pageSize } },
  });
  const rows = table.getRowModel().rows;

  return (
    <div className="grid">
      <Table>
        <TableHeader className="bg-muted/50">
          {table.getHeaderGroups().map((group) => (
            <TableRow key={group.id} className="hover:bg-transparent">
              {group.headers.map((header) => {
                const end = header.column.columnDef.meta?.align === "end";
                const sorted = header.column.getIsSorted();
                const Icon = sortIcon[sorted || "none"];
                return (
                  <TableHead
                    key={header.id}
                    className={cn("h-10 px-4 text-xs text-muted-foreground", end && "text-right")}
                    aria-sort={sorted ? (sorted === "asc" ? "ascending" : "descending") : undefined}
                  >
                    {header.isPlaceholder ? null : header.column.getCanSort() ? (
                      <Button
                        variant="ghost"
                        size="sm"
                        className={cn(
                          "-ml-2.5 h-8 px-2.5 text-xs font-medium",
                          end && "-mr-2.5 ml-0",
                        )}
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        <table.FlexRender header={header} />
                        <Icon className="size-3.5" aria-hidden="true" />
                      </Button>
                    ) : (
                      <table.FlexRender header={header} />
                    )}
                  </TableHead>
                );
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {rows.length ? (
            rows.map((row) => (
              <TableRow
                key={row.id}
                className={cn("relative", muted?.(row.original) && "text-muted-foreground")}
              >
                {row.getAllCells().map((cell) => (
                  <TableCell
                    key={cell.id}
                    className={cn(
                      "px-4 py-3",
                      cell.column.columnDef.meta?.align === "end" && "text-right tabular-nums",
                    )}
                  >
                    <table.FlexRender cell={cell} />
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow className="hover:bg-transparent">
              <TableCell
                colSpan={columns.length}
                className="h-32 text-center text-sm text-muted-foreground"
              >
                {empty}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      {rows.length > 0 && <DataTablePagination table={table} />}
    </div>
  );
}
