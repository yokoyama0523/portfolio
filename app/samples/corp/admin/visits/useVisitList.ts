import { adminPage, visitStatuses } from "../../content/admin";
import { staff } from "../../content/staff";
import { useQueryList } from "../../hooks/useQueryList";
import { useQueryState } from "../../hooks/useQueryState";
import type { OfficeData, Visit } from "../../store/office";
import { matches, visitText } from "../../store/requests";

const NO_OWNER = "none";

const ownerKey = (visit: Visit) => visit.owner || NO_OWNER;

const counted = (visits: Visit[], key: (visit: Visit) => string) => {
  const counts = new Map<string, number>();
  for (const visit of visits) counts.set(key(visit), (counts.get(key(visit)) ?? 0) + 1);
  return counts;
};

export function useVisitList(data: OfficeData) {
  const [query, setQuery] = useQueryState("q");
  const [status, setStatus] = useQueryList("status");
  const [owner, setOwner] = useQueryList("owner");

  const rows = data.visits
    .filter((visit) => matches(query, visit.client, visitText(visit)))
    .filter((visit) => !status.length || status.includes(visit.status))
    .filter((visit) => !owner.length || owner.includes(ownerKey(visit)));

  const byStatus = counted(data.visits, (visit) => visit.status);
  const byOwner = counted(data.visits, ownerKey);
  const filtered = Boolean(query || status.length || owner.length);

  return {
    rows,
    filtered,
    search: { value: query, onChange: setQuery, label: adminPage.visits.search },
    clear: () => {
      setQuery("");
      setStatus([]);
      setOwner([]);
    },
    facets: {
      status: {
        value: status,
        onChange: setStatus,
        options: visitStatuses.map((item) => ({
          value: item.id,
          label: item.label,
          count: byStatus.get(item.id) ?? 0,
        })),
      },
      owner: {
        value: owner,
        onChange: setOwner,
        options: [
          ...staff.map((member) => ({
            value: member.id,
            label: member.name,
            count: byOwner.get(member.id) ?? 0,
          })),
          {
            value: NO_OWNER,
            label: adminPage.common.unassigned,
            count: byOwner.get(NO_OWNER) ?? 0,
          },
        ],
      },
    },
  };
}
