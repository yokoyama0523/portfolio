import { useId, useState } from "react";
import { toast } from "sonner";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
import { cmsPage } from "../../content/office/cms";
import { ymd } from "../../lib/dates";
import type { FeaturePage, PublishStatus } from "../../store/office/types";
import { FilterSelect } from "../common/FilterSelect";
import { FormDialog } from "../common/FormDialog";
import { FormRow } from "../common/FormRow";
import { EntryDialogFooter } from "./EntryDialogFooter";
import { publishOptions } from "./publish";
import { slugOf } from "./useFeaturePages";

const text = cmsPage.pages;
const editor = cmsPage.editor;

type Props = {
  page: FeaturePage;
  isNew: boolean;
  onSave: (page: FeaturePage) => void;
  onRemove: (id: string) => void;
  onClose: () => void;
};

export function PageDialog({ page, isNew, onSave, onRemove, onClose }: Props) {
  const formId = useId();
  const [draft, setDraft] = useState(page);
  const [missing, setMissing] = useState(false);
  const set = <K extends keyof FeaturePage>(key: K, value: FeaturePage[K]) =>
    setDraft((current) => ({ ...current, [key]: value }));
  const field = (key: string) => `${formId}-${key}`;

  return (
    <FormDialog
      open
      onOpenChange={(open) => open || onClose()}
      title={isNew ? editor.newPage : editor.editPage}
      wide
      footer={
        <EntryDialogFooter
          formId={formId}
          onCancel={onClose}
          onRemove={
            isNew
              ? undefined
              : () => {
                  onRemove(page.id);
                  toast.success(editor.removed);
                  onClose();
                }
          }
        />
      }
    >
      <form
        id={formId}
        className="grid gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (!draft.title.trim()) {
            setMissing(true);
            return;
          }
          onSave({ ...draft, title: draft.title.trim(), updated: ymd(new Date()) });
          toast.success(editor.saved);
          onClose();
        }}
      >
        <FormRow
          id={field("title")}
          label={editor.title}
          error={missing ? editor.needTitle : undefined}
        >
          <Input
            id={field("title")}
            value={draft.title}
            aria-invalid={missing || undefined}
            onChange={(event) => {
              setMissing(false);
              set("title", event.target.value);
            }}
          />
        </FormRow>
        <div className="grid grid-cols-two gap-4 max-md:grid-cols-one">
          <FormRow
            id={field("slug")}
            label={editor.slug}
            hint={`${editor.slugHint}　${text.url(draft.slug || "…")}`}
          >
            <Input
              id={field("slug")}
              className="font-en"
              value={draft.slug}
              onChange={(event) => set("slug", slugOf(event.target.value))}
            />
          </FormRow>
          <FormRow
            id={field("status")}
            label={editor.status}
            hint={editor.statusNote[draft.status]}
          >
            <FilterSelect
              id={field("status")}
              className="w-full"
              label={editor.status}
              value={draft.status}
              onChange={(value) => set("status", value as PublishStatus)}
              options={publishOptions}
            />
          </FormRow>
        </div>
        <FormRow id={field("description")} label={editor.description}>
          <Input
            id={field("description")}
            value={draft.description}
            onChange={(event) => set("description", event.target.value)}
          />
        </FormRow>
        <FormRow id={field("body")} label={editor.body}>
          <Textarea
            id={field("body")}
            className="min-h-48"
            value={draft.body}
            onChange={(event) => set("body", event.target.value)}
          />
        </FormRow>
      </form>
    </FormDialog>
  );
}
