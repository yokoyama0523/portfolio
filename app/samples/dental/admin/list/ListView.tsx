import { SearchIcon } from "lucide-react";
import { useMemo } from "react";
import { Card } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { adminPage } from "../../content/admin";
import type { Reservation, Source, Status } from "../../store/clinic";
import { FilterSelect } from "../common/FilterSelect";
import { PageHeader } from "../common/PageHeader";
import { SegmentFilter } from "../common/SegmentFilter";
import { DataTable } from "../table/DataTable";
import { reservationColumns } from "./reservationColumns";
import { useReservationList } from "./useReservationList";

const text = adminPage.list;

type Props = {
  title: string;
  description: string;
  reservations: Reservation[];
  onOpen: (id: string) => void;
};

const optionsOf = <K extends string>(labels: Record<K, string>) => [
  { value: "all", label: text.all },
  ...(Object.keys(labels) as K[]).map((key) => ({ value: key, label: labels[key] })),
];

const statusOptions = optionsOf<Status>(adminPage.status);
const sourceOptions = optionsOf<Source>(adminPage.source);

export function ListView({ title, description, reservations, onOpen }: Props) {
  const list = useReservationList(reservations);
  const columns = useMemo(() => reservationColumns(onOpen), [onOpen]);
  return (
    <>
      <PageHeader title={title} description={description} />
      <div className="flex flex-wrap items-center gap-2">
        <SegmentFilter
          label={text.period}
          value={list.period}
          options={text.periods}
          onChange={list.setPeriod}
        />
        <FilterSelect
          label={text.status}
          value={list.status}
          options={statusOptions}
          onChange={list.setStatus}
        />
        <FilterSelect
          label={text.source}
          value={list.source}
          options={sourceOptions}
          onChange={list.setSource}
        />
        <div className="relative ml-auto min-w-search max-md:ml-0 max-md:w-full max-md:min-w-0">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            className="bg-background pl-8"
            placeholder={text.search}
            aria-label={text.search}
            value={list.query}
            onChange={(e) => list.setQuery(e.target.value)}
          />
        </div>
      </div>
      <Card className="gap-0 overflow-hidden py-0 shadow-none">
        <DataTable
          key={list.period}
          columns={columns}
          data={list.rows}
          rowId={(r) => r.id}
          empty={text.empty}
          sorting={[{ id: "when", desc: list.period === "past" }]}
          muted={(r) => r.status === "cancelled"}
        />
      </Card>
    </>
  );
}
