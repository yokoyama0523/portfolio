import { useState } from "react";
import { cmsPage } from "../../content/office/cms";
import { ymd } from "../../lib/dates";
import { useOffice } from "../../store/office/OfficeContext";
import type { FeaturePage, PublishStatus } from "../../store/office/types";
import { useToast } from "../../ui/ToastContext";
import { PlusIcon } from "../Icons";
import { Badge, Dialog, Field, Lead, Panel } from "../kit";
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
import { publishStatuses, publishTone } from "./Posts";

const text = cmsPage.pages;
const editor = cmsPage.editor;
const c = text.columns;

function PageEditor({ page, onClose }: { page: FeaturePage | null; onClose: () => void }) {
  const office = useOffice();
  const toast = useToast();
  const [draft, setDraft] = useState<FeaturePage>(
    () =>
      page ?? {
        id: `G-${Date.now().toString(36)}`,
        title: "",
        slug: "",
        status: "draft",
        updated: ymd(new Date()),
        description: "",
        body: "",
      },
  );
  const [missing, setMissing] = useState(false);
  const set = <K extends keyof FeaturePage>(key: K, value: FeaturePage[K]) =>
    setDraft((current) => ({ ...current, [key]: value }));
  const title = page ? editor.editPage : editor.newPage;
  const save = () => {
    if (!draft.title.trim()) return setMissing(true);
    const next = { ...draft, title: draft.title.trim(), updated: ymd(new Date()) };
    office.update("pages", (list) =>
      page ? list.map((item) => (item.id === page.id ? next : item)) : [next, ...list],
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
        <div className="grid grid-cols-two gap-4 max-md:grid-cols-one">
          <Field label={editor.slug} hint={`${editor.slugHint}　${text.url(draft.slug || "…")}`}>
            <input
              className={`${control} font-en`}
              value={draft.slug}
              onChange={(event) =>
                set("slug", event.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""))
              }
            />
          </Field>
          <Field label={editor.status} hint={editor.statusNote[draft.status]}>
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
        </div>
        <Field label={editor.description}>
          <input
            className={control}
            value={draft.description}
            onChange={(event) => set("description", event.target.value)}
          />
        </Field>
        <Field label={editor.body}>
          <textarea
            className={`${control} h-auto min-h-48 py-2 leading-relaxed`}
            value={draft.body}
            onChange={(event) => set("body", event.target.value)}
          />
        </Field>
        <div className="flex flex-wrap items-center gap-2">
          {page && (
            <button
              type="button"
              className={`${quiet} text-sale hover:text-sale`}
              onClick={() => {
                if (!window.confirm(editor.removeConfirm)) return;
                office.update("pages", (list) => list.filter((item) => item.id !== page.id));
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

export function FeaturePages() {
  const office = useOffice();
  const [editing, setEditing] = useState<{ page: FeaturePage | null } | null>(null);
  const pages = [...(office.data?.pages ?? [])].sort((a, b) => b.updated.localeCompare(a.updated));
  return (
    <>
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <Lead>{text.lead}</Lead>
        <button type="button" className={primary} onClick={() => setEditing({ page: null })}>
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
                <th className={th}>{c.slug}</th>
                <th className={th}>{c.updated}</th>
                <th className={th}>{c.status}</th>
              </tr>
            </thead>
            <tbody>
              {pages.map((page) => (
                <tr key={page.id} className={row}>
                  <td className={td}>
                    <button
                      type="button"
                      className={`${rowLink} font-f font-normal whitespace-normal`}
                      onClick={() => setEditing({ page })}
                    >
                      {page.title}
                    </button>
                    {page.description && (
                      <span className={`${mute} mt-0.5 block`}>{page.description}</span>
                    )}
                  </td>
                  <td className={`${td} font-en whitespace-nowrap text-mute`}>
                    {text.url(page.slug)}
                  </td>
                  <td className={`${td} font-en whitespace-nowrap text-mute tabular-nums`}>
                    {page.updated.replace(/-/g, "/")}
                  </td>
                  <td className={td}>
                    <Badge tone={publishTone[page.status]}>{cmsPage.status[page.status]}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {pages.length === 0 && <p className={empty}>{text.empty}</p>}
        </div>
      </Panel>
      {editing && (
        <PageEditor
          key={editing.page?.id ?? "new"}
          page={editing.page}
          onClose={() => setEditing(null)}
        />
      )}
    </>
  );
}
