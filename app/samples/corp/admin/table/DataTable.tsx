import { type RowData, type SortingState, useTable } from "@tanstack/react-table";
import { ArrowDownIcon, ArrowUpIcon, ChevronsUpDownIcon, SearchIcon } from "lucide-react";
import { type ReactNode, useMemo } from "react";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import { Checkbox } from "../../components/ui/checkbox";
import { Input } from "../../components/ui/input";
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
import { adminTable, type Columns, columnsOf } from "./features";

const text = adminPage.table;

type Search = { value: string; onChange: (value: string) => void; label: string };

type Props<T extends RowData> = {
  columns: Columns<T>;
  data: T[];
  rowId: (row: T) => string;
  empty: ReactNode;
  search?: Search;
  filters?: ReactNode;
  filtered?: boolean;
  onClearFilters?: () => void;
  sorting?: SortingState;
  selectable?: (row: T) => string;
  bulk?: (rows: T[], clear: () => void) => ReactNode;
  muted?: (row: T) => boolean;
};

const sortIcon = { asc: ArrowUpIcon, desc: ArrowDownIcon, none: ChevronsUpDownIcon };

const hiddenBelow = {
  sm: "max-sm:hidden",
  md: "max-md:hidden",
  lg: "max-lg:hidden",
  xl: "max-xl:hidden",
};

export function DataTable<T extends RowData>({
  columns,
  data,
  rowId,
  empty,
  search,
  filters,
  filtered = false,
  onClearFilters,
  sorting = [],
  selectable,
  bulk,
  muted,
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
    initialState: {
      sorting,
      pagination: { pageIndex: 0, pageSize: text.pageSizes[1] },
    },
  });

  const picked = table.getSelectedRowModel().rows.map((row) => row.original);
  const rows = table.getRowModel().rows;
  const visible = table.getAllLeafColumns().length;
  const clear = () => table.resetRowSelection();
  const showBulk = Boolean(bulk) && picked.length > 0;

  return (
    <Card className="min-w-0 gap-0 overflow-hidden py-0 shadow-none">
      {(search || filters || bulk) && (
        <div className="flex min-h-15 flex-wrap items-center gap-2 border-b px-4 py-3">
          {showBulk ? (
            <>
              <span className="mr-2 text-sm font-medium tabular-nums">
                {text.selected(picked.length)}
              </span>
              {bulk?.(picked, clear)}
              <Button variant="ghost" size="sm" className="ml-auto" onClick={clear}>
                {text.clearSelection}
              </Button>
            </>
          ) : (
            <>
              {search && (
                <div className="relative w-full sm:w-72">
                  <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder={search.label}
                    aria-label={search.label}
                    value={search.value}
                    onChange={(event) => search.onChange(event.target.value)}
                    className="h-8 pl-8"
                  />
                </div>
              )}
              {filters}
              {filtered && onClearFilters && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 text-muted-foreground"
                  onClick={onClearFilters}
                >
                  {text.filterClearAll}
                </Button>
              )}
            </>
          )}
        </div>
      )}
      <Table>
        <TableHeader className="bg-muted/60">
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
                      "h-10 px-2 text-xs font-medium text-muted-foreground first:pl-4 last:pr-4 sm:px-3 sm:first:pl-5 sm:last:pr-5",
                      end && "text-right",
                      meta?.hideBelow && hiddenBelow[meta.hideBelow],
                      header.column.id === "select" && "w-10",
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
                data-state={row.getIsSelected() ? "selected" : undefined}
                className={cn("relative", muted?.(row.original) && "text-muted-foreground")}
              >
                {row.getAllCells().map((cell) => {
                  const meta = cell.column.columnDef.meta;
                  return (
                    <TableCell
                      key={cell.id}
                      className={cn(
                        "h-14 px-2 first:pl-4 last:pr-4 sm:px-3 sm:first:pl-5 sm:last:pr-5",
                        meta?.align === "end" && "text-right tabular-nums",
                        meta?.wrap && "whitespace-normal",
                        meta?.hideBelow && hiddenBelow[meta.hideBelow],
                        cell.column.id === "select" && "w-10",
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
              <TableCell colSpan={visible} className="p-0">
                {empty}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      {rows.length > 0 && (
        <div className="border-t">
          <DataTablePagination table={table} />
        </div>
      )}
    </Card>
  );
}
