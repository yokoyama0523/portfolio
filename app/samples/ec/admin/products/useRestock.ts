import { useOffice } from "../../store/office/OfficeContext";
import type { RestockRequest } from "../../store/office/types";
import { useShop } from "../../store/ShopContext";

const keyOf = (item: RestockRequest) => `${item.productId}|${item.color}|${item.size}`;

export function useRestock() {
  const office = useOffice();
  const { stock } = useShop();
  const grouped = new Map<string, RestockRequest[]>();
  for (const item of office.data?.restock ?? [])
    grouped.set(keyOf(item), [...(grouped.get(keyOf(item)) ?? []), item]);

  const groups = [...grouped.entries()]
    .map(([key, list]) => {
      const [first] = list;
      return {
        key,
        first,
        list,
        waiting: list.filter((item) => !item.notifiedAt).length,
        left: stock(first.productId, first.color, first.size),
        last:
          list
            .map((item) => item.at)
            .sort()
            .at(-1) ?? "",
      };
    })
    .sort((a, b) => b.waiting - a.waiting);

  const notify = (key: string) => {
    const at = new Date().toISOString();
    office.update("restock", (list) =>
      list.map((item) =>
        keyOf(item) === key && !item.notifiedAt ? { ...item, notifiedAt: at } : item,
      ),
    );
  };

  return { groups, notify };
}

export type RestockGroup = ReturnType<typeof useRestock>["groups"][number];
