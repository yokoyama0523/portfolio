import { type RowData, type SortingState, useTable } from "@tanstack/react-table";
import { ArrowDown, ArrowUp, ChevronsUpDown } from "lucide-react";
import { type ReactNode, useMemo } from "react";
import { Button } from "../../components/ui/button";
import { Checkbox } from "../../components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import { officeCommon as text } from "../../content/office/nav";
import { cn } from "../../lib/utils";
import { DataTablePagination } from "./DataTablePagination";
import { adminTable, type Columns, columnsOf } from "./features";

type Props<T extends RowData> = {
  columns: Columns<T>;
  data: T[];
  rowId: (row: T) => string;
  empty: ReactNode;
  pageSize?: number;
  sorting?: SortingState;
  selectable?: (row: T) => string;
  canSelect?: (row: T) => boolean;
  bulk?: (rows: T[], clear: () => void) => ReactNode;
  paginate?: boolean;
  active?: string;
  footer?: ReactNode;
};

const sortIcon = { asc: ArrowUp, desc: ArrowDown, none: ChevronsUpDown };

const hiddenBelow = {
  md: "max-md:hidden",
  lg: "max-lg:hidden",
  xl: "max-xl:hidden",
  "2xl": "max-2xl:hidden",
};

export function DataTable<T extends RowData>({
  columns,
  data,
  rowId,
  empty,
  pageSize = text.pageSizes[1],
  sorting = [],
  selectable,
  canSelect,
  bulk,
  paginate = true,
  active,
  footer,
}: Props<T>) {
  const allColumns = useMemo(() => {
    if (!selectable) return columns;
    const helper = columnsOf<T>();
    return helper.columns([
      helper.display({
        id: "select",
        meta: { hideBelow: "md" },
        header: ({ table }) => (
          <Checkbox
            className="relative z-1"
            aria-label={text.selectAll}
            checked={
              table.getIsAllPageRowsSelected() ||
              (table.getIsSomePageRowsSelected() && "indeterminate")
            }
            onCheckedChange={(value) => table.toggleAllPageRowsSelected(value === true)}
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            className="relative z-1"
            aria-label={text.selectRow(selectable(row.original))}
            checked={row.getIsSelected()}
            disabled={!row.getCanSelect()}
            onCheckedChange={(value) => row.toggleSelected(value === true)}
          />
        ),
      }),
      ...columns,
    ]);
  }, [columns, selectable]);

  const table = useTable({
    features: adminTable,
    columns: allColumns,
    data,
    getRowId: rowId,
    defaultColumn: { enableSorting: false },
    enableRowSelection: canSelect ? (row) => canSelect(row.original) : true,
    initialState: {
      sorting,
      pagination: { pageIndex: 0, pageSize: paginate ? pageSize : Number.MAX_SAFE_INTEGER },
    },
  });

  const picked = table.getSelectedRowModel().rows.map((row) => row.original);
  const rows = table.getRowModel().rows;

  return (
    <div className="grid">
      {bulk && picked.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 border-b bg-muted/50 px-4 py-2 text-sm">
          <span className="mr-2 font-medium">{text.selected(picked.length)}</span>
          {bulk(picked, () => table.resetRowSelection())}
          <Button
            variant="ghost"
            size="sm"
            className="ml-auto"
            onClick={() => table.resetRowSelection()}
          >
            {text.clearSelection}
          </Button>
        </div>
      )}
      <Table>
        <TableHeader className="bg-muted/50">
          {table.getHeaderGroups().map((group) => (
            <TableRow key={group.id} className="hover:bg-transparent">
              {group.headers.map((header) => {
                const meta = header.column.columnDef.meta;
                const end = meta?.align === "end";
                const sorted = header.column.getIsSorted();
                const Icon = sortIcon[sorted || "none"];
                return (
                  <TableHead
                    key={header.id}
                    className={cn(
                      "h-10 px-4 text-xs text-muted-foreground max-md:px-3",
                      end && "text-right",
                      meta?.hideBelow && hiddenBelow[meta.hideBelow],
                      header.column.id === "select" && "w-10 pr-0",
                    )}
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
                className={cn("relative", row.id === active && "bg-muted/50")}
                data-state={row.getIsSelected() ? "selected" : undefined}
                aria-current={row.id === active || undefined}
              >
                {row.getAllCells().map((cell) => {
                  const meta = cell.column.columnDef.meta;
                  return (
                    <TableCell
                      key={cell.id}
                      className={cn(
                        "px-4 py-3 max-md:px-3",
                        meta?.align === "end" && "text-right tabular-nums",
                        meta?.wrap && "whitespace-normal",
                        meta?.hideBelow && hiddenBelow[meta.hideBelow],
                        cell.column.id === "select" && "w-10 pr-0",
                      )}
                    >
                      <table.FlexRender cell={cell} />
                    </TableCell>
                  );
                })}
              </TableRow>
            ))
          ) : (
            <TableRow className="hover:bg-transparent">
              <TableCell
                colSpan={allColumns.length}
                className="h-32 text-center text-sm text-muted-foreground"
              >
                {empty}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
        {footer && rows.length > 0 && <TableFooter>{footer}</TableFooter>}
      </Table>
      {paginate && rows.length > 0 && <DataTablePagination table={table} />}
    </div>
  );
}
