import { useState } from "react";
import { cmsPage, postCategories } from "../../content/office/cms";
import { ymd } from "../../lib/dates";
import { useOffice } from "../../store/office/OfficeContext";
import type { Post, PublishStatus } from "../../store/office/types";
import { useToast } from "../../ui/ToastContext";
import { PlusIcon } from "../Icons";
import { Badge, Dialog, Field, Lead, Panel, type Tone } from "../kit";
import {
  control,
  empty,
  mute,
  primary,
  quiet,
  row,
  rowLink,
  secondary,
  selectControl,
  tableBase,
  tableWrap,
  td,
  th,
} from "../ui";

const text = cmsPage.posts;
const editor = cmsPage.editor;
const c = text.columns;

export const publishTone: Record<PublishStatus, Tone> = {
  published: "ok",
  scheduled: "info",
  draft: "neutral",
};

export const publishStatuses = Object.keys(cmsPage.status) as PublishStatus[];

function PostEditor({ post, onClose }: { post: Post | null; onClose: () => void }) {
  const office = useOffice();
  const toast = useToast();
  const [draft, setDraft] = useState<Post>(
    () =>
      post ?? {
        id: `P-${Date.now().toString(36)}`,
        title: "",
        category: postCategories[0],
        at: ymd(new Date()),
        status: "draft",
        body: "",
      },
  );
  const [missing, setMissing] = useState(false);
  const set = <K extends keyof Post>(key: K, value: Post[K]) =>
    setDraft((current) => ({ ...current, [key]: value }));
  const title = post ? editor.editPost : editor.newPost;
  const save = () => {
    if (!draft.title.trim()) return setMissing(true);
    const next = { ...draft, title: draft.title.trim() };
    office.update("posts", (list) =>
      post ? list.map((item) => (item.id === post.id ? next : item)) : [next, ...list],
    );
    toast(editor.saved);
    onClose();
  };
  return (
    <Dialog open title={title} onClose={onClose} wide>
      <form
        className="grid gap-4 px-6 py-6"
        onSubmit={(event) => {
          event.preventDefault();
          save();
        }}
      >
        <h2 className="text-15 font-medium">{title}</h2>
        <Field
          label={editor.title}
          error={missing && !draft.title.trim() ? editor.needTitle : undefined}
        >
          <input
            className={control}
            value={draft.title}
            aria-invalid={missing && !draft.title.trim() ? true : undefined}
            onChange={(event) => {
              setMissing(false);
              set("title", event.target.value);
            }}
          />
        </Field>
        <div className="grid grid-cols-three gap-4 max-md:grid-cols-one">
          <Field label={editor.category}>
            <select
              className={selectControl}
              value={draft.category}
              onChange={(event) => set("category", event.target.value)}
            >
              {postCategories.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </Field>
          <Field label={editor.status} hint={cmsPage.editor.statusNote[draft.status]}>
            <select
              className={selectControl}
              value={draft.status}
              onChange={(event) => set("status", event.target.value as PublishStatus)}
            >
              {publishStatuses.map((status) => (
                <option key={status} value={status}>
                  {cmsPage.status[status]}
                </option>
              ))}
            </select>
          </Field>
          <Field label={editor.date}>
            <input
              className={`${control} font-en`}
              type="date"
              value={draft.at}
              onChange={(event) => set("at", event.target.value)}
            />
          </Field>
        </div>
        <Field label={editor.body}>
          <textarea
            className={`${control} h-auto min-h-48 py-2 leading-relaxed`}
            value={draft.body}
            onChange={(event) => set("body", event.target.value)}
          />
        </Field>
        <div className="flex flex-wrap items-center gap-2">
          {post && (
            <button
              type="button"
              className={`${quiet} text-sale hover:text-sale`}
              onClick={() => {
                if (!window.confirm(editor.removeConfirm)) return;
                office.update("posts", (list) => list.filter((item) => item.id !== post.id));
                toast(editor.removed);
                onClose();
              }}
            >
              {editor.remove}
            </button>
          )}
          <span className="flex-1" />
          <button type="button" className={secondary} onClick={onClose}>
            {editor.cancel}
          </button>
          <button type="submit" className={primary}>
            {editor.save}
          </button>
        </div>
      </form>
    </Dialog>
  );
}

export function Posts() {
  const office = useOffice();
  const [editing, setEditing] = useState<{ post: Post | null } | null>(null);
  const posts = [...(office.data?.posts ?? [])].sort((a, b) => b.at.localeCompare(a.at));
  return (
    <>
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <Lead>{text.lead}</Lead>
        <button type="button" className={primary} onClick={() => setEditing({ post: null })}>
          <PlusIcon className="size-3.5" />
          {text.create}
        </button>
      </div>
      <Panel flush>
        <div className={tableWrap}>
          <table className={tableBase}>
            <thead>
              <tr>
                <th className={th}>{c.title}</th>
                <th className={th}>{c.category}</th>
                <th className={th}>{c.at}</th>
                <th className={th}>{c.status}</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post.id} className={row}>
                  <td className={td}>
                    <button
                      type="button"
                      className={`${rowLink} font-f font-normal whitespace-normal`}
                      onClick={() => setEditing({ post })}
                    >
                      {post.title}
                    </button>
                    {post.body && (
                      <span className={`${mute} mt-0.5 line-clamp-1 block`}>{post.body}</span>
                    )}
                  </td>
                  <td className={`${td} whitespace-nowrap`}>{post.category}</td>
                  <td className={`${td} font-en whitespace-nowrap text-mute tabular-nums`}>
                    {post.at.replace(/-/g, "/")}
                  </td>
                  <td className={td}>
                    <Badge tone={publishTone[post.status]}>{cmsPage.status[post.status]}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {posts.length === 0 && <p className={empty}>{text.empty}</p>}
        </div>
      </Panel>
      {editing && (
        <PostEditor
          key={editing.post?.id ?? "new"}
          post={editing.post}
          onClose={() => setEditing(null)}
        />
      )}
    </>
  );
}
