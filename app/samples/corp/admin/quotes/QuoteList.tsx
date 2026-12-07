import { adminPage } from "../../content/admin";
import type { OfficeData } from "../../store/office";
import { ListEmpty } from "../common/ListEmpty";
import { PageHeader } from "../page/PageHeader";
import { DataTable } from "../table/DataTable";
import { DataTableFacetedFilter } from "../table/DataTableFacetedFilter";
import { QuoteBulkActions } from "./QuoteBulkActions";
import { quoteColumns } from "./quoteColumns";
import { useQuoteList } from "./useQuoteList";

const text = adminPage.quotes;

type Props = { title: string; description: string; data: OfficeData };

export function QuoteList({ title, description, data }: Props) {
  const list = useQuoteList(data);
  const empty = list.filtered ? text.emptyFiltered : text.empty;
  return (
    <>
      <PageHeader title={title} description={description} />
      <DataTable
        columns={quoteColumns}
        data={list.rows}
        rowId={(row) => row.quote.id}
        sorting={[{ id: "receivedAt", desc: true }]}
        search={list.search}
        filters={
          <>
            <DataTableFacetedFilter title={text.filters.status} {...list.facets.status} />
            <DataTableFacetedFilter title={text.filters.owner} {...list.facets.owner} />
            <DataTableFacetedFilter title={text.filters.industry} {...list.facets.industry} />
          </>
        }
        filtered={list.filtered}
        onClearFilters={list.clear}
        selectable={(row) => row.quote.id}
        bulk={(rows, clear) => <QuoteBulkActions rows={rows} clear={clear} />}
        muted={(row) => row.quote.status === "lost"}
        empty={
          <ListEmpty
            title={empty.title}
            description={empty.description}
            filtered={list.filtered}
            onClear={list.clear}
          />
        }
      />
    </>
  );
}
