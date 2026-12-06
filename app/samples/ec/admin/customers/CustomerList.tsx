import { useState } from "react";
import { Link } from "react-router";
import { adminPage } from "../../content/admin";
import { customersPage } from "../../content/office/customers";
import { paths } from "../../content/paths";
import { useOffice } from "../../store/office/OfficeContext";
import { yen } from "../../store/pricing";
import { useShop } from "../../store/ShopContext";
import type { Order, User } from "../../store/types";
import { SearchIcon } from "../../ui/Icons";
import { Badge, Kpi, KpiRow, Pager, pageOf, Tabs, useNow } from "../kit";
import { dateStamp, initialOf, liveOrders } from "../stats";
import {
  avatar,
  card,
  control,
  empty,
  mute,
  row,
  rowLink,
  tableBase,
  tableWrap,
  td,
  tdRight,
  th,
  thRight,
  toolbar,
} from "../ui";
import { rankOf, yearTotals } from "./rank";

const text = adminPage.customers;
const extra = customersPage.list;
const c = text.columns;
const PER_PAGE = 25;
const PERCENT = 100;

const prefOf = (user: User | null, order?: Order) =>
  (user ? (user.addresses.find((address) => address.main) ?? user.addresses[0])?.pref : "") ||
  order?.addr.pref ||
  "";

export const customerHref = (email: string) =>
  paths.admin("customers", "detail", `email=${encodeURIComponent(email)}`);

export function CustomerList() {
  const { users, orders } = useShop();
  const office = useOffice();
  const now = useNow() ?? new Date();
  const [tab, setTab] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const live = liveOrders(orders.all);
  const byEmail = new Map<string, Order[]>();
  for (const order of live) byEmail.set(order.email, [...(byEmail.get(order.email) ?? []), order]);
  const year = yearTotals(orders.all, now);
  const ranks = office.data?.ranks ?? [];
  const emails = [...new Set([...Object.keys(users), ...byEmail.keys()])];
  const all = emails
    .map((email) => {
      const mine = byEmail.get(email) ?? [];
      const user = users[email] ?? null;
      return {
        email,
        user,
        name: user?.name ?? mine[0]?.name ?? email,
        count: mine.length,
        total: mine.reduce((sum, order) => sum + order.total, 0),
        last:
          mine
            .map((order) => order.at)
            .sort()
            .at(-1) ?? "",
        pref: prefOf(user, mine[0]),
        since: user?.since ?? "",
        rank: user ? rankOf(ranks, year[email] ?? 0) : null,
      };
    })
    .sort((a, b) => b.total - a.total || b.since.localeCompare(a.since));
  const keyword = query.trim().toLowerCase();
  const tests: Record<string, (item: (typeof all)[number]) => boolean> = {
    "": (item) => item.user !== null,
    buyers: (item) => item.user !== null && item.count > 0,
    subscribed: (item) => item.user?.news === true,
    guests: (item) => item.user === null,
  };
  const matched = all.filter(
    (item) =>
      !keyword ||
      `${item.name}${item.user?.kana ?? ""}${item.email}${item.pref}`
        .toLowerCase()
        .includes(keyword),
  );
  const shown = matched.filter(tests[tab] ?? tests[""]);
  const view = pageOf(shown, page, PER_PAGE);
  const members = all.filter((item) => item.user);
  const buyers = members.filter((item) => item.count > 0);

  return (
    <>
      <KpiRow>
        <Kpi label={text.stats.count} value={text.people(members.length)} />
        <Kpi
          label={text.stats.repeat}
          value={`${buyers.length ? Math.round((buyers.filter((item) => item.count > 1).length / buyers.length) * PERCENT) : 0}%`}
        />
        <Kpi
          label={text.stats.average}
          value={yen(
            buyers.length ? buyers.reduce((sum, item) => sum + item.total, 0) / buyers.length : 0,
          )}
        />
      </KpiRow>
      <section className={card}>
        <div className="px-5 pt-3">
          <Tabs
            items={extra.tabs.map((item) => ({
              ...item,
              count: matched.filter(tests[item.id]).length,
            }))}
            value={tab}
            label={text.search}
            onChange={(id) => {
              setTab(id);
              setPage(1);
            }}
          />
          <div className={toolbar}>
            <label className="relative flex-1">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-mute" />
              <input
                className={`${control} w-full pl-8.5`}
                type="search"
                placeholder={text.search}
                aria-label={text.search}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setPage(1);
                }}
              />
            </label>
          </div>
        </div>
        <div className={tableWrap}>
          <table className={tableBase}>
            <thead>
              <tr>
                <th className={th}>{c.customer}</th>
                <th className={th}>{extra.rank}</th>
                <th className={th}>{c.area}</th>
                <th className={th}>{c.since}</th>
                <th className={thRight}>{c.orders}</th>
                <th className={thRight}>{c.total}</th>
                <th className={th}>{c.last}</th>
              </tr>
            </thead>
            <tbody>
              {view.rows.map((item) => (
                <tr key={item.email} className={row}>
                  <td className={td}>
                    <span className="flex items-center gap-3">
                      <i className={avatar}>{initialOf(item.name)}</i>
                      <span className="grid gap-0.5">
                        <Link
                          className={`${rowLink} font-f font-normal`}
                          to={customerHref(item.email)}
                        >
                          {item.name}
                        </Link>
                        <span className={`${mute} font-en`}>{item.email}</span>
                      </span>
                    </span>
                  </td>
                  <td className={td}>
                    {item.rank ? (
                      <Badge tone={item.rank.id === "black" ? "ink" : "neutral"}>
                        {item.rank.name}
                      </Badge>
                    ) : (
                      <span className={mute}>{extra.guest}</span>
                    )}
                  </td>
                  <td className={`${td} whitespace-nowrap`}>{item.pref || text.none}</td>
                  <td className={`${td} font-en whitespace-nowrap text-mute tabular-nums`}>
                    {item.since ? item.since.replace(/-/g, "/") : text.none}
                  </td>
                  <td className={tdRight}>{text.times(item.count)}</td>
                  <td className={tdRight}>{yen(item.total)}</td>
                  <td className={`${td} font-en whitespace-nowrap text-mute tabular-nums`}>
                    {item.last ? dateStamp(item.last) : text.none}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {shown.length === 0 && <p className={empty}>{text.empty}</p>}
        </div>
        <Pager
          total={shown.length}
          start={view.start}
          shown={view.rows.length}
          current={view.current}
          pages={view.pages}
          onPage={setPage}
        />
      </section>
    </>
  );
}
