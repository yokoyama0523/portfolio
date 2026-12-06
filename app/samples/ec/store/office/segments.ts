import type { SegmentId } from "../../content/office/marketing";
import { orderStatus } from "../../content/orderStatus";
import { shippingDefaults } from "../../content/shipping";
import { addDays, ymd } from "../../lib/dates";
import { productById } from "../pricing";
import type { Order, User } from "../types";

const VIP_TOTAL = 1000000;
const RECENT_DAYS = 90;
const NEW_DAYS = 30;
const KANTO = shippingDefaults.zones.find((zone) => zone.id === "kanto")?.prefs ?? [];

export type Member = { email: string; user: User; orders: Order[]; total: number; last: string };

export const membersOf = (users: Record<string, User>, orders: Order[]): Member[] => {
  const live = orders.filter((order) => order.status !== orderStatus.cancelled);
  const byEmail = new Map<string, Order[]>();
  for (const order of live) byEmail.set(order.email, [...(byEmail.get(order.email) ?? []), order]);
  return Object.entries(users).map(([email, user]) => {
    const mine = byEmail.get(email) ?? [];
    return {
      email,
      user,
      orders: mine,
      total: mine.reduce((sum, order) => sum + order.total, 0),
      last:
        mine
          .map((order) => order.at)
          .sort()
          .at(-1) ?? "",
    };
  });
};

const homePref = (user: User) =>
  (user.addresses.find((address) => address.main) ?? user.addresses[0])?.pref ?? "";

export const segmentTest = (now: Date): Record<SegmentId, (member: Member) => boolean> => {
  const recent = addDays(now, -RECENT_DAYS).toISOString();
  const fresh = ymd(addDays(now, -NEW_DAYS));
  return {
    all: (member) => member.user.news,
    vip: (member) => member.total >= VIP_TOTAL,
    recent: (member) => member.last >= recent,
    repeat: (member) => member.orders.length >= 2,
    dormant: (member) => member.orders.length === 0,
    newcomer: (member) => member.user.since >= fresh,
    kanto: (member) => KANTO.includes(homePref(member.user)),
    bags: (member) =>
      member.orders.some((order) =>
        order.items.some((item) => productById[item.id]?.category === "bags"),
      ),
  };
};

export const segmentMembers = (members: Member[], id: SegmentId, now: Date) => {
  const test = segmentTest(now)[id];
  return members.filter(test);
};

export const reachOf = (members: Member[], id: SegmentId, now: Date) =>
  segmentMembers(members, id, now).filter((member) => member.user.news).length;
