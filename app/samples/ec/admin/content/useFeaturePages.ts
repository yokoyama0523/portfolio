import { ymd } from "../../lib/dates";
import { useOffice } from "../../store/office/OfficeContext";
import type { FeaturePage } from "../../store/office/types";

export const blankPage = (now: Date): FeaturePage => ({
  id: `G-${now.getTime().toString(36)}`,
  title: "",
  slug: "",
  status: "draft",
  updated: ymd(now),
  description: "",
  body: "",
});

export const slugOf = (value: string) => value.toLowerCase().replace(/[^a-z0-9-]/g, "");

export function useFeaturePages() {
  const office = useOffice();
  return {
    list: [...(office.data?.pages ?? [])].sort((a, b) => b.updated.localeCompare(a.updated)),
    save: (entry: FeaturePage) =>
      office.update("pages", (list) =>
        list.some((item) => item.id === entry.id)
          ? list.map((item) => (item.id === entry.id ? entry : item))
          : [entry, ...list],
      ),
    remove: (id: string) => office.update("pages", (list) => list.filter((item) => item.id !== id)),
  };
}
