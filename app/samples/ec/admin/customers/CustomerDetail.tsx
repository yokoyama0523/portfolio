import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import { StatusPill } from "../../components/StatusPill";
import { customersPage, noteTags } from "../../content/office/customers";
import { ordersPage } from "../../content/office/orders";
import { orderStatus } from "../../content/orderStatus";
import { paths } from "../../content/paths";
import { useOffice } from "../../store/office/OfficeContext";
import { yen } from "../../store/pricing";
import { useShop } from "../../store/ShopContext";
import { useToast } from "../../ui/ToastContext";
import { PlusIcon } from "../Icons";
import { BackLink, Badge, Kpi, KpiRow, Panel, Toggle, useNow } from "../kit";
import { returnTone } from "../orders/Returns";
import { dateStamp, initialOf, newestFirst } from "../stats";
import {
  control,
  empty,
  eyebrow,
  mute,
  primary,
  row,
  rowLink,
  secondary,
  tableBase,
  tableWrap,
  td,
  tdRight,
  th,
  thRight,
} from "../ui";
import { nextRankOf, rankOf, yearTotals } from "./rank";

const text = customersPage.detail;

function Notes({ email }: { email: string }) {
  const office = useOffice();
  const toast = useToast();
  const saved = office.data?.notes[email] ?? { memo: "", tags: [] };
  const [memo, setMemo] = useState(saved.memo);
  const [tags, setTags] = useState(saved.tags);
  const options = [...new Set([...noteTags, ...saved.tags])];
  const dirty = memo !== saved.memo || tags.join() !== saved.tags.join();
  return (
    <Panel title={text.memo}>
      <textarea
        className={`${control} h-auto min-h-24 w-full py-2 leading-relaxed`}
        aria-label={text.memo}
        placeholder={text.memoPlaceholder}
        value={memo}
        onChange={(event) => setMemo(event.target.value)}
      />
      <p className={`${eyebrow} mt-4 mb-2`}>{text.tags}</p>
      <div className="flex flex-wrap gap-1.5">
        {options.map((tag) => {
          const on = tags.includes(tag);
          return (
            <button
              key={tag}
              type="button"
              aria-pressed={on}
              className="rounded-pill border border-line px-2.5 py-0.75 text-11.5 text-mute transition-colors hover:border-mute aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-w"
              onClick={() => setTags(on ? tags.filter((item) => item !== tag) : [...tags, tag])}
            >
              {tag}
            </button>
          );
        })}
      </div>
      <div className="mt-4 flex justify-end">
        <button
          type="button"
          className={`${secondary} h-8 px-3`}
          disabled={!dirty}
          onClick={() => {
            office.update("notes", (notes) => ({ ...notes, [email]: { memo, tags } }));
            toast(text.saved);
          }}
        >
          {text.save}
        </button>
      </div>
    </Panel>
  );
}

export function CustomerDetail() {
  const [params] = useSearchParams();
  const email = params.get("email") ?? "";
  const shop = useShop();
  const office = useOffice();
  const now = useNow() ?? new Date();
  const user = shop.users[email];
  const mine = newestFirst(shop.orders.all.filter((order) => order.email === email));
  const live = mine.filter((order) => order.status !== orderStatus.cancelled);
  if (!user && !mine.length)
    return (
      <>
        <BackLink to={paths.admin("customers")} label={text.back} />
        <p className={`${mute} py-10`}>{text.notFound}</p>
      </>
    );
  const name = user?.name ?? mine[0].name;
  const total = live.reduce((sum, order) => sum + order.total, 0);
  const ranks = office.data?.ranks ?? [];
  const year = yearTotals(shop.orders.all, now)[email] ?? 0;
  const rank = user ? rankOf(ranks, year) : null;
  const next = user ? nextRankOf(ranks, year) : null;
  const returns = office.data?.returns.filter((item) => item.email === email) ?? [];
  const inquiries = office.data?.inquiries.filter((item) => item.email === email) ?? [];
  const addresses = user?.addresses ?? (mine[0] ? [{ ...mine[0].addr, kana: "", main: true }] : []);
  const first = live.at(-1);

  return (
    <>
      <BackLink to={paths.admin("customers")} label={text.back} />
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div className="flex items-center gap-4">
          <i className="grid size-12 place-items-center rounded-circle bg-ink text-16 text-w not-italic">
            {initialOf(name)}
          </i>
          <div className="grid gap-1">
            <h2 className="flex flex-wrap items-center gap-2.5 text-18 font-normal">
              {name}
              {rank && <Badge tone={rank.id === "black" ? "ink" : "neutral"}>{rank.name}</Badge>}
              {!user && <Badge>{ordersPage.detail.guest}</Badge>}
            </h2>
            <p className={mute}>
              {user?.kana && <span className="mr-3">{user.kana}</span>}
              {user
                ? text.since(user.since.replace(/-/g, "/"))
                : first && text.guestSince(dateStamp(first.at))}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <a className={secondary} href={`mailto:${email}`}>
            {text.mail}
          </a>
          <Link
            className={primary}
            to={paths.admin("orders", "new", `email=${encodeURIComponent(email)}`)}
          >
            <PlusIcon className="size-3.5" />
            {text.newOrder}
          </Link>
        </div>
      </div>
      <KpiRow>
        <Kpi label={text.stats.total} value={yen(total)} />
        <Kpi label={text.stats.orders} value={text.times(live.length)} />
        <Kpi label={text.stats.average} value={yen(live.length ? total / live.length : 0)} />
        <Kpi label={text.stats.last} value={live[0] ? dateStamp(live[0].at) : text.none} />
      </KpiRow>
      <div className="grid grid-cols-page items-start gap-4 max-md:grid-cols-one">
        <div className="grid grid-cols-one gap-4">
          <Panel title={text.orders} flush>
            <div className={tableWrap}>
              <table className={tableBase}>
                <thead>
                  <tr>
                    <th className={th}>{ordersPage.shipping.columns.no}</th>
                    <th className={th}>{ordersPage.returns.columns.at}</th>
                    <th className={thRight}>{ordersPage.shipping.columns.items}</th>
                    <th className={thRight}>{ordersPage.detail.total}</th>
                    <th className={th}>{ordersPage.detail.status}</th>
                  </tr>
                </thead>
                <tbody>
                  {mine.map((order) => (
                    <tr key={order.no} className={row}>
                      <td className={td}>
                        <Link
                          className={rowLink}
                          to={paths.admin("orders", "detail", `no=${order.no}`)}
                        >
                          {order.no}
                        </Link>
                      </td>
                      <td className={`${td} font-en whitespace-nowrap text-mute tabular-nums`}>
                        {dateStamp(order.at)}
                      </td>
                      <td className={tdRight}>
                        {ordersPage.shipping.units(order.items.reduce((s, i) => s + i.qty, 0))}
                      </td>
                      <td className={tdRight}>{yen(order.total)}</td>
                      <td className={td}>
                        <StatusPill status={order.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {mine.length === 0 && <p className={empty}>{text.noOrders}</p>}
            </div>
          </Panel>
          {returns.length > 0 && (
            <Panel title={text.returns}>
              <ul className="grid gap-2.5">
                {returns.map((item) => (
                  <li key={item.id} className="flex flex-wrap items-center gap-3 text-12.5">
                    <Link
                      className="font-en underline-offset-4 hover:underline"
                      to={paths.admin("orders", "returns")}
                    >
                      {item.id}
                    </Link>
                    <span>{ordersPage.returns.kinds[item.kind]}</span>
                    <span className={`${mute} font-en`}>{dateStamp(item.at)}</span>
                    <Badge tone={returnTone[item.status]}>
                      {ordersPage.returns.status[item.status]}
                    </Badge>
                  </li>
                ))}
              </ul>
            </Panel>
          )}
          <Panel title={text.inquiries}>
            {inquiries.length ? (
              <ul className="grid gap-2.5">
                {inquiries.map((item) => (
                  <li key={item.id} className="flex flex-wrap items-center gap-3 text-12.5">
                    <Link
                      className="underline-offset-4 hover:underline"
                      to={paths.admin("customers", "inquiries", `id=${item.id}`)}
                    >
                      {item.subject}
                    </Link>
                    <span className={`${mute} font-en`}>{dateStamp(item.at)}</span>
                    <Badge
                      tone={
                        item.status === "open" ? "warn" : item.status === "pending" ? "info" : "ok"
                      }
                    >
                      {customersPage.inquiries.status[item.status]}
                    </Badge>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={mute}>{text.noInquiries}</p>
            )}
          </Panel>
        </div>
        <div className="grid grid-cols-one gap-4">
          {rank && (
            <Panel title={text.rank}>
              <p className="flex items-baseline justify-between gap-3">
                <span className="text-15">{rank.name}</span>
                <span className="font-en text-12.5 tabular-nums">{yen(year)}</span>
              </p>
              {next ? (
                <>
                  <svg
                    className="mt-3 h-1.5 w-full"
                    viewBox="0 0 100 2"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <rect width="100" height="2" className="fill-admin-bg" />
                    <rect
                      width={Math.min(100, (year / next.threshold) * 100)}
                      height="2"
                      className="fill-ink"
                    />
                  </svg>
                  <p className={`${mute} mt-2`}>
                    {text.toNext(next.name, yen(next.threshold - year))}
                  </p>
                </>
              ) : (
                <p className={`${mute} mt-2`}>{text.top}</p>
              )}
            </Panel>
          )}
          <Panel title={text.contact}>
            <dl className="grid gap-3 text-12.5">
              <div className="grid gap-0.5">
                <dt className={mute}>{text.email}</dt>
                <dd className="font-en break-all">{email}</dd>
              </div>
              <div className="grid gap-0.5">
                <dt className={mute}>{text.tel}</dt>
                <dd className="font-en">{user?.tel || mine[0]?.addr.tel || text.none}</dd>
              </div>
            </dl>
            {user && (
              <div className="mt-4 border-t border-line pt-4">
                <Toggle
                  checked={user.news}
                  label={text.news}
                  hint={user.news ? text.newsOn : text.newsOff}
                  onChange={(news) => shop.auth.save(email, { news })}
                />
              </div>
            )}
          </Panel>
          <Panel title={text.addresses}>
            {addresses.length ? (
              <ul className="grid gap-4">
                {addresses.map((address) => (
                  <li key={`${address.zip}${address.addr1}`} className="text-12.5 leading-cozy">
                    {address.main && user && <Badge>{text.main}</Badge>}
                    <p className={address.main && user ? "mt-1.5" : ""}>
                      {address.name}
                      <br />〒{address.zip} {address.pref}
                      {address.addr1} {address.addr2}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={mute}>{text.noAddress}</p>
            )}
          </Panel>
          <Notes email={email} />
        </div>
      </div>
    </>
  );
}
