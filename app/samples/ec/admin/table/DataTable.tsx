import { type RowData, type SortingState, useTable } from "@tanstack/react-table";
import { ArrowDown, ArrowUp, ChevronsUpDown } from "lucide-react";
import { type ReactNode, useMemo } from "react";
import { Button } from "../../components/ui/button";
import { Card, CardFooter, CardHeader, CardTitle } from "../../components/ui/card";
import { Checkbox } from "../../components/ui/checkbox";
import { Input } from "../../components/ui/input";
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
import { DataTableViewOptions } from "./DataTableViewOptions";
import { adminTable, type Columns, columnsOf } from "./features";

type Search = { value: string; onChange: (value: string) => void; label: string };

type Props<T extends RowData> = {
  columns: Columns<T>;
  data: T[];
  rowId: (row: T) => string;
  empty: ReactNode;
  title?: ReactNode;
  actions?: ReactNode;
  views?: ReactNode;
  search?: Search;
  filters?: ReactNode;
  filtered?: boolean;
  onClearFilters?: () => void;
  viewOptions?: boolean;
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
  title,
  actions,
  views,
  search,
  filters,
  filtered = false,
  onClearFilters,
  viewOptions,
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
        enableHiding: false,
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
  const visible = table.getVisibleLeafColumns().length;
  const showOptions = viewOptions ?? Boolean(search || views || filters);
  const showControls = Boolean(views || search || filters || (showOptions && !title));
  const showBulk = Boolean(bulk) && picked.length > 0;
  const showHeader = Boolean(title || actions || showControls || showBulk);

  return (
    <Card className="@container/table gap-6 overflow-hidden border-border/60 py-6 shadow-none">
      {showHeader && (
        <CardHeader className="grid-cols-1 grid-rows-1 border-b">
          <div className="flex flex-col gap-4">
            {(title || actions) && (
              <div className="flex flex-wrap items-center justify-between gap-2">
                {title && (
                  <CardTitle className="text-base leading-snug">
                    <h2>{title}</h2>
                  </CardTitle>
                )}
                <div className="flex shrink-0 items-center gap-2">
                  {actions}
                  {showOptions && <DataTableViewOptions table={table} />}
                </div>
              </div>
            )}
            {showBulk ? (
              <div className="flex min-h-9 flex-wrap items-center gap-2 text-sm">
                <span className="mr-2 font-medium">{text.selected(picked.length)}</span>
                {bulk?.(picked, () => table.resetRowSelection())}
                <Button
                  variant="ghost"
                  size="sm"
                  className="ml-auto"
                  onClick={() => table.resetRowSelection()}
                >
                  {text.clearSelection}
                </Button>
              </div>
            ) : (
              showControls && (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="min-w-0 max-w-full">{views}</div>
                  <div className="ms-auto flex w-full flex-wrap items-center justify-end gap-2 @2xl/table:w-auto">
                    {search && (
                      <Input
                        type="search"
                        placeholder={search.label}
                        aria-label={search.label}
                        value={search.value}
                        onChange={(event) => search.onChange(event.target.value)}
                        className="h-8 w-full @sm/table:w-64"
                      />
                    )}
                    {filters}
                    {filtered && onClearFilters && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 text-xs text-muted-foreground"
                        onClick={onClearFilters}
                      >
                        {text.filterClearAll}
                      </Button>
                    )}
                    {showOptions && !title && <DataTableViewOptions table={table} />}
                  </div>
                </div>
              )
            )}
          </div>
        </CardHeader>
      )}
      <div className="-my-6">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((group) => (
              <TableRow key={group.id} className="border-border/50 hover:bg-transparent">
                {group.headers.map((header) => {
                  const meta = header.column.columnDef.meta;
                  const end = meta?.align === "end";
                  const sorted = header.column.getIsSorted();
                  const Icon = sortIcon[sorted || "none"];
                  return (
                    <TableHead
                      key={header.id}
                      className={cn(
                        "first:pl-6 last:pr-6",
                        end && "text-right",
                        meta?.hideBelow && hiddenBelow[meta.hideBelow],
                        header.column.id === "select" && "w-10",
                      )}
                      aria-sort={
                        sorted ? (sorted === "asc" ? "ascending" : "descending") : undefined
                      }
                    >
                      {header.isPlaceholder ? null : header.column.getCanSort() ? (
                        <Button
                          variant="ghost"
                          size="sm"
                          className={cn("-ml-3 h-8 px-3 font-medium", end && "-mr-3 ml-0")}
                          onClick={header.column.getToggleSortingHandler()}
                        >
                          <table.FlexRender header={header} />
                          <Icon className="size-3.5 text-muted-foreground" aria-hidden="true" />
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
                  className={cn("relative border-border/50", row.id === active && "bg-muted/50")}
                  data-state={row.getIsSelected() ? "selected" : undefined}
                  aria-current={row.id === active || undefined}
                >
                  {row.getVisibleCells().map((cell) => {
                    const meta = cell.column.columnDef.meta;
                    return (
                      <TableCell
                        key={cell.id}
                        className={cn(
                          "h-12 first:pl-6 last:pr-6",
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
                <TableCell colSpan={visible} className="h-24 text-center text-muted-foreground">
                  {empty}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
          {footer && rows.length > 0 && <TableFooter>{footer}</TableFooter>}
        </Table>
      </div>
      {paginate && rows.length > 0 && (
        <CardFooter className="border-t">
          <DataTablePagination table={table} />
        </CardFooter>
      )}
    </Card>
  );
}
