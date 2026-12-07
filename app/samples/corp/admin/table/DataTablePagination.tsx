import type { ReactTable, RowData } from "@tanstack/react-table";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { Button } from "../../components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { adminPage } from "../../content/admin";
import type { AdminTable } from "./features";

const text = adminPage.table;

type Props<T extends RowData> = { table: ReactTable<AdminTable, T> };

export function DataTablePagination<T extends RowData>({ table }: Props<T>) {
  const { pageIndex, pageSize } = table.state.pagination;
  const total = table.getRowCount();
  const from = pageIndex * pageSize + 1;
  const to = Math.min(total, from + pageSize - 1);
  return (
    <div className="flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3">
      <span className="text-sm text-muted-foreground tabular-nums">
        {text.range(from, to, total)}
      </span>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground max-sm:hidden">{text.rowsPerPage}</span>
          <Select
            value={String(pageSize)}
            onValueChange={(value) => table.setPageSize(Number(value))}
          >
            <SelectTrigger size="sm" className="w-fit" aria-label={text.rowsPerPage}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {text.pageSizes.map((size) => (
                <SelectItem key={size} value={String(size)}>
                  {size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <nav aria-label={text.pagination} className="flex items-center gap-1">
          <Button
            variant="outline"
            size="icon-sm"
            aria-label={text.prev}
            disabled={!table.getCanPreviousPage()}
            onClick={() => table.previousPage()}
          >
            <ChevronLeftIcon />
          </Button>
          <Button
            variant="outline"
            size="icon-sm"
            aria-label={text.next}
            disabled={!table.getCanNextPage()}
            onClick={() => table.nextPage()}
          >
            <ChevronRightIcon />
          </Button>
        </nav>
      </div>
    </div>
  );
}
