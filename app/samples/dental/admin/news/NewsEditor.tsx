import { ExternalLinkIcon, Trash2Icon } from "lucide-react";
import { useId, useState } from "react";
import { toast } from "sonner";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { Separator } from "../../components/ui/separator";
import { Textarea } from "../../components/ui/textarea";
import { adminPage } from "../../content/admin";
import { type NewsCategory, type NewsPost, newsCategories } from "../../content/posts";
import { startOfToday, ymd } from "../../lib/dates";
import { clinicActions } from "../../store/clinic";
import { dotDate, newsPath, newsState } from "../../store/news";
import { ConfirmButton } from "../common/ConfirmButton";
import { FormRow } from "../common/FormRow";
import { SidePanel } from "../common/SidePanel";
import { DateInput } from "../DateInput";

const text = adminPage.news.editor;

type Props = { id: string; news: NewsPost[]; onClose: () => void };

const blank = (id: string, date: string): NewsPost => ({
  id,
  date,
  category: "お知らせ",
  title: "",
  body: "",
  published: false,
});

export function NewsEditor({ id, news, onClose }: Props) {
  const formId = useId();
  const today = ymd(startOfToday());
  const saved = news.find((post) => post.id === id) ?? null;
  const [draft, setDraft] = useState<NewsPost>(() => saved ?? blank(id, today));
  const [tried, setTried] = useState(false);

  const errors = {
    title: !draft.title.trim() ? text.errors.title : undefined,
    date: !draft.date ? text.errors.date : undefined,
    body: !draft.body.trim() ? text.errors.body : undefined,
  };
  const show = (key: keyof typeof errors) => (tried ? errors[key] : undefined);
  const set = (patch: Partial<NewsPost>) => setDraft((current) => ({ ...current, ...patch }));

  const save = (published: boolean) => {
    setTried(true);
    if (errors.title || errors.date || errors.body) return;
    const next = { ...draft, title: draft.title.trim(), body: draft.body.trim(), published };
    clinicActions.saveNews(next);
    setDraft(next);
    const live = published && next.date <= today;
    const message = !published
      ? text.drafted
      : next.date > today
        ? text.scheduled(dotDate(next.date))
        : saved?.published
          ? text.updated
          : text.published;
    toast.success(message, {
      action: live
        ? { label: text.view, onClick: () => window.open(newsPath(id), "_blank", "noopener") }
        : undefined,
    });
  };

  const remove = () => {
    clinicActions.removeNews(id);
    toast.success(text.removed);
    onClose();
  };

  const live = saved !== null && newsState(saved, today) === "live";

  return (
    <SidePanel open title={saved ? text.editTitle : text.newTitle} onClose={onClose}>
      <div className="grid gap-4">
        <FormRow id={`${formId}-title`} label={text.title} error={show("title")}>
          <Input
            id={`${formId}-title`}
            value={draft.title}
            aria-invalid={Boolean(show("title")) || undefined}
            onChange={(e) => set({ title: e.target.value })}
          />
        </FormRow>
        <FormRow id={`${formId}-category`} label={text.category}>
          <Select
            value={draft.category}
            onValueChange={(value) => set({ category: value as NewsCategory })}
          >
            <SelectTrigger id={`${formId}-category`} className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {newsCategories.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FormRow>
        <FormRow id={`${formId}-date`} label={text.date} error={show("date")}>
          <DateInput
            id={`${formId}-date`}
            label={text.date}
            value={draft.date}
            invalid={Boolean(show("date"))}
            onChange={(date) => set({ date })}
          />
        </FormRow>
        <FormRow id={`${formId}-body`} label={text.body} hint={text.bodyHint} error={show("body")}>
          <Textarea
            id={`${formId}-body`}
            className="min-h-60"
            value={draft.body}
            aria-invalid={Boolean(show("body")) || undefined}
            aria-describedby={`${formId}-body-hint`}
            onChange={(e) => set({ body: e.target.value })}
          />
        </FormRow>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => save(true)}>{saved?.published ? text.update : text.publish}</Button>
        <Button variant="outline" onClick={() => save(false)}>
          {saved?.published ? text.unpublish : text.saveDraft}
        </Button>
        {live && (
          <Button variant="ghost" asChild>
            <a href={newsPath(id)} target="_blank" rel="noopener">
              {text.view}
              <ExternalLinkIcon />
            </a>
          </Button>
        )}
      </div>
      {saved && (
        <>
          <Separator />
          <ConfirmButton
            title={text.remove}
            description={text.removeConfirm}
            confirm={text.remove}
            destructive
            onConfirm={remove}
          >
            <Button
              variant="ghost"
              className="justify-self-start text-destructive hover:text-destructive"
            >
              <Trash2Icon />
              {text.remove}
            </Button>
          </ConfirmButton>
        </>
      )}
    </SidePanel>
  );
}
