import { useRef, useState } from "react";
import { cx } from "~/samples/shared/cx";
import { addDays, jpDate, startOfToday, ymd } from "~/samples/shared/dates";
import { adminPage } from "../content/admin";
import { Pager } from "./Pager";
import { type Reservation, type Source, type Status, toMinutes } from "./store";
import {
  choiceLabel,
  choiceName,
  count,
  empty,
  filters,
  input,
  link,
  listCell,
  listHead,
  listHeadCell,
  listRow,
  listTable,
  pill,
  segment,
  segmentButton,
  select,
  tableWrap,
  tag,
} from "./ui";

const text = adminPage.list;
type Period = (typeof text.periods)[number]["id"];

const parse = (date: string) => {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(y, m - 1, d);
};

const inPeriod = (r: Reservation, period: Period) => {
  const today = ymd(startOfToday());
  if (period === "today") return r.date === today;
  if (period === "week") return r.date >= today && r.date <= ymd(addDays(startOfToday(), 6));
  if (period === "past") return r.date < today;
  return r.date > today || (r.date === today && r.status === "booked");
};

const order = (a: Reservation, b: Reservation) =>
  a.date === b.date ? toMinutes(a.time) - toMinutes(b.time) : a.date < b.date ? -1 : 1;

type Props = { reservations: Reservation[]; onOpen: (id: string) => void };

const columns = ["when", "name", "menu", "kind", "source", "status"] as const;

export function ListView({ reservations, onOpen }: Props) {
  const [period, setPeriod] = useState<Period>("upcoming");
  const [status, setStatus] = useState<Status | "all">("all");
  const [source, setSource] = useState<Source | "all">("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const top = useRef<HTMLDivElement>(null);

  const q = query.trim();
  const rows = reservations
    .filter((r) => inPeriod(r, period))
    .filter((r) => status === "all" || r.status === status)
    .filter((r) => source === "all" || r.source === source)
    .filter(
      (r) =>
        !q || r.name.includes(q) || r.kana.includes(q) || r.tel.includes(q) || r.id.includes(q),
    )
    .sort(period === "past" ? (a, b) => order(b, a) : order);
  const last = Math.max(1, Math.ceil(rows.length / text.pageSize));
  const current = Math.min(page, last);
  const start = (current - 1) * text.pageSize;
  const shown = rows.slice(start, start + text.pageSize);
  const filtered =
    <T,>(set: (value: T) => void) =>
    (value: T) => {
      set(value);
      setPage(1);
    };
  const goTo = (next: number) => {
    setPage(next);
    top.current?.scrollIntoView({ block: "start" });
  };

  return (
    <>
      <div className={filters} ref={top}>
        <fieldset className={segment}>
          <legend className="sr-only">{text.period}</legend>
          {text.periods.map((item, i) => (
            <button
              key={item.id}
              type="button"
              className={segmentButton(period === item.id, i === 0)}
              aria-pressed={period === item.id}
              onClick={() => filtered(setPeriod)(item.id)}
            >
              {item.label}
            </button>
          ))}
        </fieldset>
        <label className={choiceLabel}>
          <span className={choiceName}>{text.status}</span>
          <select
            className={select}
            value={status}
            onChange={(e) => filtered(setStatus)(e.target.value as Status | "all")}
          >
            <option value="all">{text.all}</option>
            {(Object.keys(adminPage.status) as Status[]).map((key) => (
              <option key={key} value={key}>
                {adminPage.status[key]}
              </option>
            ))}
          </select>
        </label>
        <label className={choiceLabel}>
          <span className={choiceName}>{text.source}</span>
          <select
            className={select}
            value={source}
            onChange={(e) => filtered(setSource)(e.target.value as Source | "all")}
          >
            <option value="all">{text.all}</option>
            {(Object.keys(adminPage.source) as Source[]).map((key) => (
              <option key={key} value={key}>
                {adminPage.source[key]}
              </option>
            ))}
          </select>
        </label>
        <input
          type="search"
          className={`${input} min-w-search max-md:min-w-0 max-md:grow max-md:basis-full`}
          placeholder={text.search}
          aria-label={text.search}
          value={query}
          onChange={(e) => filtered(setQuery)(e.target.value)}
        />
        <span className={count}>
          {rows.length > 0
            ? text.range(start + 1, start + shown.length, rows.length)
            : text.count(0)}
        </span>
      </div>
      <div className={tableWrap}>
        {rows.length === 0 ? (
          <p className={empty}>{text.empty}</p>
        ) : (
          <table className={`${listTable} min-w-list-table`}>
            <thead className={listHead}>
              <tr>
                {columns.map((column) => (
                  <th key={column} scope="col" className={listHeadCell}>
                    {text.columns[column]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {shown.map((r) => {
                const cell = cx(listCell, "py-2.5", r.status === "cancelled" && "text-ink-2");
                return (
                  <tr key={r.id} className={`${listRow} max-md:gap-y-1`}>
                    <td className={`${cell} max-md:col-start-1 max-md:row-start-1`}>
                      <button
                        type="button"
                        className={`${link} whitespace-nowrap`}
                        onClick={() => onOpen(r.id)}
                      >
                        {jpDate(parse(r.date))}
                        <span className="ml-2 tabular-nums">{r.time}</span>
                      </button>
                    </td>
                    <td className={`${cell} max-md:col-start-1 max-md:row-start-2`}>
                      <b className="block font-medium">{r.name}</b>
                      <small className="text-12 text-ink-2">{r.tel}</small>
                    </td>
                    <td
                      className={`${cell} max-md:col-start-1 max-md:row-start-3 max-md:text-ink-2`}
                    >
                      {r.menu}
                    </td>
                    <td
                      className={`${cell} max-md:col-start-2 max-md:row-start-3 max-md:justify-self-end`}
                    >
                      {r.kind === "初診" && <span className={tag(true)}>{r.kind}</span>}
                    </td>
                    <td
                      className={`${cell} max-md:col-start-2 max-md:row-start-2 max-md:text-right max-md:text-12 max-md:text-ink-2`}
                    >
                      {adminPage.source[r.source]}
                    </td>
                    <td
                      className={`${cell} max-md:col-start-2 max-md:row-start-1 max-md:justify-self-end`}
                    >
                      <span className={pill(r.status)}>{adminPage.status[r.status]}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
      <Pager current={current} last={last} onPage={goTo} />
    </>
  );
}
