import { marketingPage, segmentRules } from "../../content/office/marketing";
import { download } from "../../lib/download";
import { type Member, membersOf, segmentMembers } from "../../store/office/segments";
import { useShop } from "../../store/ShopContext";
import { ordersCsv } from "../stats";

const text = marketingPage.segments;

const csvOf = (list: Member[]) =>
  ordersCsv(
    text.csvHead,
    list.map((member) => [
      member.user.name,
      member.user.kana,
      member.email,
      member.user.since,
      member.user.news ? text.subscribed.yes : text.subscribed.no,
    ]),
  );

export function useSegments(now: Date) {
  const { users, orders } = useShop();
  const members = membersOf(users, orders.all);
  const rows = segmentRules.map((rule) => ({
    ...rule,
    list: segmentMembers(members, rule.id, now),
  }));
  return {
    rows,
    total: members.length,
    exportCsv: (id: string, list: Member[]) => download(text.csvName(id), csvOf(list)),
  };
}

export type SegmentRow = ReturnType<typeof useSegments>["rows"][number];
