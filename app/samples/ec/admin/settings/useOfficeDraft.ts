import { useOffice } from "../../store/office/OfficeContext";
import type { Office } from "../../store/office/types";
import { useDraft } from "../useDraft";

export function useOfficeDraft<K extends keyof Office>(key: K, fallback: Office[K]) {
  const office = useOffice();
  const draft = useDraft(office.data?.[key] ?? fallback);
  return { ...draft, save: () => office.update(key, () => draft.draft) };
}
