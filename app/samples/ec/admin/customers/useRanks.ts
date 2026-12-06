import { useOffice } from "../../store/office/OfficeContext";
import type { Rank } from "../../store/office/types";
import { useShop } from "../../store/ShopContext";
import { useDraft } from "../useDraft";
import { rankOf, yearTotals } from "./rank";

export function useRanks(now: Date) {
  const office = useOffice();
  const { users, orders } = useShop();
  const { draft, setDraft, dirty, reset } = useDraft(office.data?.ranks ?? []);
  const totals = yearTotals(orders.all, now);
  const members = Object.keys(users);
  const buyers = members.filter((email) => (totals[email] ?? 0) > 0);
  const countIn = (emails: string[], id: string) =>
    emails.filter((email) => rankOf(draft, totals[email] ?? 0)?.id === id).length;

  return {
    list: draft,
    members: Object.fromEntries(draft.map((rank) => [rank.id, countIn(members, rank.id)])),
    buyers: draft.map((rank) => ({ rank, count: countIn(buyers, rank.id) })),
    change: (id: string, changes: Partial<Rank>) =>
      setDraft(draft.map((rank) => (rank.id === id ? { ...rank, ...changes } : rank))),
    dirty,
    reset,
    save: () => office.update("ranks", () => draft),
  };
}
