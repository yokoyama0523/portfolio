import { useState } from "react";
import { startOfToday, ymd } from "~/samples/shared/dates";
import { adminPage } from "../content/admin";
import { type NewsCategory, type NewsPost, newsCategories } from "../content/posts";
import { DateInput } from "./DateInput";
import { dotDate, newsPath, newsState } from "./news";
import { Sheet } from "./Sheet";
import { clinicActions } from "./store";
import {
  actions,
  block,
  btn,
  fieldName,
  ghost,
  input,
  select,
  statusText,
  textareaBase,
  underline,
  warn,
  wide,
} from "./ui";

const text = adminPage.news.editor;

type Props = { id: string; news: NewsPost[]; onClose: () => void };

export function NewsEditor({ id, news, onClose }: Props) {
  const today = ymd(startOfToday());
  const saved = news.find((post) => post.id === id) ?? null;
  const [draft, setDraft] = useState<NewsPost>(
    () =>
      saved ?? {
        id,
        date: today,
        category: "お知らせ",
        title: "",
        body: "",
        published: false,
      },
  );
  const [tried, setTried] = useState(false);
  const [message, setMessage] = useState("");

  const errors = [
    !draft.title.trim() && text.errors.title,
    !draft.date && text.errors.date,
    !draft.body.trim() && text.errors.body,
  ].filter((error): error is string => Boolean(error));

  const set = (patch: Partial<NewsPost>) => {
    setDraft((current) => ({ ...current, ...patch }));
    setMessage("");
  };

  const save = (published: boolean) => {
    setTried(true);
    if (errors.length > 0) return;
    const next = { ...draft, title: draft.title.trim(), body: draft.body.trim(), published };
    clinicActions.saveNews(next);
    setDraft(next);
    if (!published) setMessage(text.drafted);
    else if (next.date > today) setMessage(text.scheduled(dotDate(next.date)));
    else setMessage(saved?.published ? text.updated : text.published);
  };

  const remove = () => {
    if (!window.confirm(text.removeConfirm)) return;
    clinicActions.removeNews(id);
    onClose();
  };

  const live = saved !== null && newsState(saved, today) === "live";

  return (
    <Sheet title={saved ? text.editTitle : text.newTitle} onClose={onClose}>
      <div className="mb-3.5 grid grid-cols-2 gap-x-3 gap-y-2.5">
        <label className={wide}>
          <span className={fieldName}>{text.title}</span>
          <input
            className={`${input} w-full`}
            value={draft.title}
            aria-invalid={tried && !draft.title.trim()}
            onChange={(e) => set({ title: e.target.value })}
          />
        </label>
        <label>
          <span className={fieldName}>{text.category}</span>
          <select
            className={`${select} w-full`}
            value={draft.category}
            onChange={(e) => set({ category: e.target.value as NewsCategory })}
          >
            {newsCategories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <DateInput
          label={text.date}
          value={draft.date}
          invalid={tried && !draft.date}
          onChange={(date) => set({ date })}
        />
        <label className={wide}>
          <span className={fieldName}>{text.body}</span>
          <textarea
            className={`${textareaBase} min-h-60 leading-note`}
            value={draft.body}
            aria-invalid={tried && !draft.body.trim()}
            aria-describedby="news-body-hint"
            onChange={(e) => set({ body: e.target.value })}
          />
        </label>
        <p id="news-body-hint" className="col-span-full -mt-1 text-12 text-ink-2">
          {text.bodyHint}
        </p>
      </div>
      {tried && errors.length > 0 && (
        <ul className={warn} role="alert">
          {errors.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
      )}
      <div className={actions}>
        <button type="button" className={btn()} onClick={() => save(true)}>
          {saved?.published ? text.update : text.publish}
        </button>
        <button type="button" className={btn({ line: true })} onClick={() => save(false)}>
          {saved?.published ? text.unpublish : text.saveDraft}
        </button>
      </div>
      <p className={`${statusText} mt-3 min-h-note`} role="status">
        {message}
        {message && live && (
          <a
            className={`${underline} ml-2.5 whitespace-nowrap text-ink`}
            href={newsPath(id)}
            target="_blank"
            rel="noopener"
          >
            {text.view}
          </a>
        )}
      </p>
      {saved && (
        <div className={block}>
          <button type="button" className={ghost({ danger: true })} onClick={remove}>
            {text.remove}
          </button>
        </div>
      )}
    </Sheet>
  );
}
