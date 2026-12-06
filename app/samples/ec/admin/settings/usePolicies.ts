import { policySeeds } from "../../content/office/settings";
import { ymd } from "../../lib/dates";
import { useOffice } from "../../store/office/OfficeContext";

export const policyTitle = (id: string) => policySeeds.find((item) => item.id === id)?.title ?? id;

export function usePolicies() {
  const office = useOffice();
  return {
    ready: office.data !== null,
    policies: office.data?.policies ?? [],
    save: (id: string, body: string) =>
      office.update("policies", (list) =>
        list.map((item) => (item.id === id ? { ...item, body, updated: ymd(new Date()) } : item)),
      ),
  };
}
