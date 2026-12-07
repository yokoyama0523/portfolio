import {
  type ColumnHelper,
  columnVisibilityFeature,
  createColumnHelper,
  createPaginatedRowModel,
  createSortedRowModel,
  metaHelper,
  type RowData,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_basic,
  sortFn_datetime,
  sortFn_text,
  tableFeatures,
} from "@tanstack/react-table";

export type AdminColumnMeta = {
  align?: "end";
  wrap?: boolean;
  hideBelow?: "md" | "lg" | "xl" | "2xl";
};

export const adminTable = tableFeatures({
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns: {
    alphanumeric: sortFn_alphanumeric,
    basic: sortFn_basic,
    datetime: sortFn_datetime,
    text: sortFn_text,
  },
  rowPaginationFeature,
  paginatedRowModel: createPaginatedRowModel(),
  rowSelectionFeature,
  columnVisibilityFeature,
  columnMeta: metaHelper<AdminColumnMeta>(),
});

export type AdminTable = typeof adminTable;

export const columnsOf = <T extends RowData>() => createColumnHelper<AdminTable, T>();

export type Columns<T extends RowData> = ReturnType<ColumnHelper<AdminTable, T>["columns"]>;
