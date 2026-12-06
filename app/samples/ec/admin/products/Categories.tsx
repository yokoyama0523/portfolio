import { useState } from "react";
import { productsPage } from "../../content/office/products";
import { useOffice } from "../../store/office/OfficeContext";
import type { CategorySetting } from "../../store/office/types";
import { useToast } from "../../ui/ToastContext";
import { BackIcon, PlusIcon } from "../Icons";
import { Field, Lead, Panel, SaveBar, Toggle, useDraft } from "../kit";
import { control, mute, secondary, tableBase, tableWrap, td, tdRight, th, thRight } from "../ui";

const text = productsPage.categories;
const c = text.columns;
const move =
  "grid size-7 place-items-center rounded-tab border border-line bg-w text-mute transition-colors hover:border-mute hover:text-ink disabled:opacity-30";

const swap = (list: CategorySetting[], from: number, to: number) => {
  const next = [...list];
  [next[from], next[to]] = [next[to], next[from]];
  return next;
};

export function Categories() {
  const office = useOffice();
  const toast = useToast();
  const source = office.data?.categories ?? [];
  const { draft, setDraft, dirty, reset } = useDraft(source);
  const [name, setName] = useState("");
  const [ja, setJa] = useState("");
  const counts: Record<string, number> = {};
  for (const meta of Object.values(office.data?.products ?? {}))
    counts[meta.category] = (counts[meta.category] ?? 0) + 1;

  return (
    <>
      <Lead>{text.lead}</Lead>
      <Panel flush>
        <div className={tableWrap}>
          <table className={tableBase}>
            <thead>
              <tr>
                <th className={`${th} w-24`}>{c.order}</th>
                <th className={th}>{c.name}</th>
                <th className={th}>{c.ja}</th>
                <th className={thRight}>{c.products}</th>
                <th className={th}>{c.visible}</th>
              </tr>
            </thead>
            <tbody>
              {draft.map((item, index) => (
                <tr key={item.id}>
                  <td className={td}>
                    <span className="flex gap-1">
                      <button
                        type="button"
                        className={move}
                        aria-label={text.up(item.ja)}
                        disabled={index === 0}
                        onClick={() => setDraft(swap(draft, index, index - 1))}
                      >
                        <BackIcon className="size-3.5 rotate-90" />
                      </button>
                      <button
                        type="button"
                        className={move}
                        aria-label={text.down(item.ja)}
                        disabled={index === draft.length - 1}
                        onClick={() => setDraft(swap(draft, index, index + 1))}
                      >
                        <BackIcon className="size-3.5 -rotate-90" />
                      </button>
                    </span>
                  </td>
                  <td className={`${td} font-en`}>{item.name}</td>
                  <td className={td}>{item.ja}</td>
                  <td className={tdRight}>{text.count(counts[item.id] ?? 0)}</td>
                  <td className={td}>
                    <Toggle
                      checked={item.visible}
                      label={<span className="sr-only">{text.visible(item.ja)}</span>}
                      onChange={(visible) =>
                        setDraft(
                          draft.map((entry) =>
                            entry.id === item.id ? { ...entry, visible } : entry,
                          ),
                        )
                      }
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
      <Panel className="mt-4" title={text.add}>
        <form
          className="flex flex-wrap items-end gap-3"
          onSubmit={(event) => {
            event.preventDefault();
            if (!name.trim() || !ja.trim()) return;
            const id = name
              .trim()
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-");
            setDraft([...draft, { id, name: name.trim(), ja: ja.trim(), visible: false }]);
            setName("");
            setJa("");
          }}
        >
          <Field label={text.newName} className="flex-1 basis-48">
            <input
              className={`${control} font-en`}
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </Field>
          <Field label={text.newJa} className="flex-1 basis-48">
            <input className={control} value={ja} onChange={(event) => setJa(event.target.value)} />
          </Field>
          <button type="submit" className={secondary} disabled={!name.trim() || !ja.trim()}>
            <PlusIcon className="size-3.5" />
            {text.add}
          </button>
        </form>
        <p className={`${mute} mt-3`}>{text.addNote}</p>
      </Panel>
      <SaveBar
        dirty={dirty}
        onDiscard={reset}
        onSave={() => {
          office.update("categories", () => draft);
          toast(text.saved);
        }}
      />
    </>
  );
}
