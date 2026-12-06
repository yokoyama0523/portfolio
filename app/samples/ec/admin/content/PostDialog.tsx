import { useId, useState } from "react";
import { toast } from "sonner";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
import { cmsPage, postCategories } from "../../content/office/cms";
import type { Post, PublishStatus } from "../../store/office/types";
import { FilterSelect } from "../common/FilterSelect";
import { FormDialog } from "../common/FormDialog";
import { FormRow } from "../common/FormRow";
import { EntryDialogFooter } from "./EntryDialogFooter";
import { publishOptions } from "./publish";

const editor = cmsPage.editor;

type Props = {
  post: Post;
  isNew: boolean;
  onSave: (post: Post) => void;
  onRemove: (id: string) => void;
  onClose: () => void;
};

export function PostDialog({ post, isNew, onSave, onRemove, onClose }: Props) {
  const formId = useId();
  const [draft, setDraft] = useState(post);
  const [missing, setMissing] = useState(false);
  const set = <K extends keyof Post>(key: K, value: Post[K]) =>
    setDraft((current) => ({ ...current, [key]: value }));
  const field = (key: string) => `${formId}-${key}`;

  return (
    <FormDialog
      open
      onOpenChange={(open) => open || onClose()}
      title={isNew ? editor.newPost : editor.editPost}
      wide
      footer={
        <EntryDialogFooter
          formId={formId}
          onCancel={onClose}
          onRemove={
            isNew
              ? undefined
              : () => {
                  onRemove(post.id);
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
          onSave({ ...draft, title: draft.title.trim() });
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
        <div className="grid grid-cols-three gap-4 max-md:grid-cols-one">
          <FormRow id={field("category")} label={editor.category}>
            <FilterSelect
              id={field("category")}
              className="w-full"
              label={editor.category}
              value={draft.category}
              onChange={(value) => set("category", value)}
              options={postCategories.map((item) => ({ value: item, label: item }))}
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
          <FormRow id={field("date")} label={editor.date}>
            <Input
              id={field("date")}
              className="font-en"
              type="date"
              value={draft.at}
              onChange={(event) => set("at", event.target.value)}
            />
          </FormRow>
        </div>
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
