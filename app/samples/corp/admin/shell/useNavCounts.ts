import type { AdminSectionId } from "../../content/admin";
import { useOffice } from "../../store/office";

export function useNavCounts(): Partial<Record<AdminSectionId, number>> {
  const data = useOffice();
  if (!data) return {};
  return {
    quotes: data.quotes.filter((quote) => quote.status === "new").length,
    visits: data.visits.filter((visit) => visit.status === "new").length,
  };
}
