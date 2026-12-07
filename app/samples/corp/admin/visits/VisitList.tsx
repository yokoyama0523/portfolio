import { adminPage } from "../../content/admin";
import type { OfficeData } from "../../store/office";
import { ListEmpty } from "../common/ListEmpty";
import { PageHeader } from "../page/PageHeader";
import { DataTable } from "../table/DataTable";
import { DataTableFacetedFilter } from "../table/DataTableFacetedFilter";
import { useVisitList } from "./useVisitList";
import { VisitBulkActions } from "./VisitBulkActions";
import { visitColumns } from "./visitColumns";

const text = adminPage.visits;

type Props = { title: string; description: string; data: OfficeData };

export function VisitList({ title, description, data }: Props) {
  const list = useVisitList(data);
  const empty = list.filtered ? text.emptyFiltered : text.empty;
  return (
    <>
      <PageHeader title={title} description={description} />
      <DataTable
        columns={visitColumns}
        data={list.rows}
        rowId={(row) => row.id}
        sorting={[{ id: "date", desc: true }]}
        search={list.search}
        filters={
          <>
            <DataTableFacetedFilter title={text.filters.status} {...list.facets.status} />
            <DataTableFacetedFilter title={text.filters.owner} {...list.facets.owner} />
          </>
        }
        filtered={list.filtered}
        onClearFilters={list.clear}
        selectable={(row) => row.id}
        bulk={(rows, clear) => <VisitBulkActions rows={rows} clear={clear} />}
        muted={(row) => row.status === "cancelled" || row.status === "done"}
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
