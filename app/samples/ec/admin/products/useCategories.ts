import { useOffice } from "../../store/office/OfficeContext";
import type { CategorySetting } from "../../store/office/types";
import { useDraft } from "../useDraft";

const slugOf = (name: string) =>
  name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-");

export function useCategories() {
  const office = useOffice();
  const { draft, setDraft, dirty, reset } = useDraft(office.data?.categories ?? []);
  const counts: Record<string, number> = {};
  for (const meta of Object.values(office.data?.products ?? {}))
    counts[meta.category] = (counts[meta.category] ?? 0) + 1;

  const move = (from: number, to: number) => {
    const next = [...draft];
    [next[from], next[to]] = [next[to], next[from]];
    setDraft(next);
  };

  const setVisible = (id: string, visible: boolean) =>
    setDraft(draft.map((entry) => (entry.id === id ? { ...entry, visible } : entry)));

  const add = (name: string, ja: string) =>
    setDraft([
      ...draft,
      {
        id: slugOf(name),
        name: name.trim(),
        ja: ja.trim(),
        visible: false,
      } satisfies CategorySetting,
    ]);

  const save = () => office.update("categories", () => draft);

  return { list: draft, counts, dirty, reset, move, setVisible, add, save };
}
