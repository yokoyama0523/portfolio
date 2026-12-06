import { postCategories } from "../../content/office/cms";
import { ymd } from "../../lib/dates";
import { useOffice } from "../../store/office/OfficeContext";
import type { Post } from "../../store/office/types";

export const blankPost = (now: Date): Post => ({
  id: `P-${now.getTime().toString(36)}`,
  title: "",
  category: postCategories[0],
  at: ymd(now),
  status: "draft",
  body: "",
});

export function usePosts() {
  const office = useOffice();
  return {
    list: [...(office.data?.posts ?? [])].sort((a, b) => b.at.localeCompare(a.at)),
    save: (entry: Post) =>
      office.update("posts", (list) =>
        list.some((item) => item.id === entry.id)
          ? list.map((item) => (item.id === entry.id ? entry : item))
          : [entry, ...list],
      ),
    remove: (id: string) => office.update("posts", (list) => list.filter((item) => item.id !== id)),
  };
}
