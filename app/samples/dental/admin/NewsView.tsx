import { useRef, useState } from "react";
import { startOfToday, ymd } from "~/samples/shared/dates";
import { NewsTag } from "../components/NewsTag";
import { adminPage } from "../content/admin";
import { type NewsCategory, type NewsPost, newsCategories } from "../content/posts";
import { byNewest, dotDate, type NewsState, newsPath, newsState } from "./news";
import { Pager } from "./Pager";
import {
  btn,
  choiceLabel,
  choiceName,
  count,
  empty,
  filters,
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
  underline,
} from "./ui";

const text = adminPage.news;
const STATES = Object.keys(text.states) as NewsState[];
const columns = ["date", "category", "title", "state", "page"] as const;
const cell = `${listCell} py-3`;

type Props = { news: NewsPost[]; onOpen: (id: string) => void; onNew: () => void };

export function NewsView({ news, onOpen, onNew }: Props) {
  const [state, setState] = useState<NewsState | "all">("all");
  const [category, setCategory] = useState<NewsCategory | "all">("all");
  const [page, setPage] = useState(1);
  const top = useRef<HTMLDivElement>(null);
  const today = ymd(startOfToday());

  const rows = news
    .filter((post) => state === "all" || newsState(post, today) === state)
    .filter((post) => category === "all" || post.category === category)
    .sort(byNewest);
  const last = Math.max(1, Math.ceil(rows.length / text.pageSize));
  const current = Math.min(page, last);
  const start = (current - 1) * text.pageSize;
  const shown = rows.slice(start, start + text.pageSize);

  const goTo = (next: number) => {
    setPage(next);
    top.current?.scrollIntoView({ block: "start" });
  };

  return (
    <>
      <div className={filters} ref={top}>
        <fieldset className={segment}>
          <legend className="sr-only">{text.state}</legend>
          {(["all", ...STATES] as const).map((id, i) => (
            <button
              key={id}
              type="button"
              className={segmentButton(state === id, i === 0)}
              aria-pressed={state === id}
              onClick={() => {
                setState(id);
                setPage(1);
              }}
            >
              {id === "all" ? text.all : text.states[id]}
            </button>
          ))}
        </fieldset>
        <label className={choiceLabel}>
          <span className={choiceName}>{text.category}</span>
          <select
            className={select}
            value={category}
            onChange={(e) => {
              setCategory(e.target.value as NewsCategory | "all");
              setPage(1);
            }}
          >
            <option value="all">{text.all}</option>
            {newsCategories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <span className={count}>
          {rows.length > 0
            ? text.range(start + 1, start + shown.length, rows.length)
            : text.count(0)}
        </span>
        <button type="button" className={btn()} onClick={onNew}>
          {text.add}
        </button>
      </div>
      <div className={tableWrap}>
        {rows.length === 0 ? (
          <p className={empty}>{text.empty}</p>
        ) : (
          <table className={`${listTable} min-w-160`}>
            <thead className={listHead}>
              <tr>
                {columns.map((column) => (
                  <th key={column} scope="col" className={`${listHeadCell} whitespace-nowrap`}>
                    {text.columns[column]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {shown.map((post) => {
                const value = newsState(post, today);
                return (
                  <tr key={post.id} className={`${listRow} max-md:gap-y-1.5`}>
                    <td
                      className={`${cell} whitespace-nowrap text-ink-2 tabular-nums max-md:col-start-1 max-md:row-start-1`}
                    >
                      {dotDate(post.date)}
                    </td>
                    <td className={`${cell} max-md:col-start-1 max-md:row-start-3`}>
                      <NewsTag category={post.category} />
                    </td>
                    <td
                      className={`${cell} w-full max-md:col-start-1 max-md:col-end-3 max-md:row-start-2 max-md:row-end-3`}
                    >
                      <button type="button" className={link} onClick={() => onOpen(post.id)}>
                        {post.title}
                      </button>
                    </td>
                    <td
                      className={`${cell} max-md:col-start-2 max-md:row-start-1 max-md:justify-self-end`}
                    >
                      <span className={pill(value)}>{text.states[value]}</span>
                    </td>
                    <td
                      className={`${cell} max-md:col-start-2 max-md:row-start-3 max-md:justify-self-end`}
                    >
                      {value === "live" && (
                        <a
                          className={`${underline} whitespace-nowrap`}
                          href={newsPath(post.id)}
                          target="_blank"
                          rel="noopener"
                        >
                          {text.view}
                        </a>
                      )}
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
