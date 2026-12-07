import type { SegmentId } from "../../content/office/marketing";
import { segmentRules } from "../../content/office/marketing";
import { useOffice } from "../../store/office/OfficeContext";
import { membersOf, reachOf } from "../../store/office/segments";
import type { Newsletter } from "../../store/office/types";
import { useShop } from "../../store/ShopContext";
import type { Tone } from "../common/StatusBadge";

export const newsletterTone: Record<Newsletter["status"], Tone> = {
  sent: "ok",
  scheduled: "info",
  draft: "neutral",
};

export const segmentName = (id: string) => segmentRules.find((rule) => rule.id === id)?.name ?? id;

export const segmentIdOf = (value: string): SegmentId =>
  segmentRules.find((rule) => rule.id === value)?.id ?? "all";

export const fillLetter = (body: string, name: string, url: string) =>
  body.replaceAll("{{name}}", name).replaceAll("{{shop_url}}", url);

export function useNewsletters(now: Date) {
  const office = useOffice();
  const { users, orders } = useShop();
  const letters = [...(office.data?.newsletters ?? [])].sort((a, b) => b.at.localeCompare(a.at));
  const members = membersOf(users, orders.all);

  const save = (entry: Newsletter) =>
    office.update("newsletters", (list) =>
      list.some((item) => item.id === entry.id)
        ? list.map((item) => (item.id === entry.id ? entry : item))
        : [entry, ...list],
    );

  const remove = (id: string) =>
    office.update("newsletters", (list) => list.filter((item) => item.id !== id));

  return {
    letters,
    reach: (segment: SegmentId) => reachOf(members, segment, now),
    save,
    remove,
  };
}
