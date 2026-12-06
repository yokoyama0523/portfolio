import { Link, useNavigate } from "react-router";
import { toast } from "sonner";
import { Button } from "../../components/ui/button";
import { marketingPage } from "../../content/office/marketing";
import { paths } from "../../content/paths";
import type { Newsletter } from "../../store/office/types";
import { EmptyState } from "../common/EmptyState";
import { PageHeader } from "../common/PageHeader";
import { StatusBadge } from "../common/StatusBadge";
import type { ScreenProps } from "../screens";
import { useNow } from "../useNow";
import { NewsletterForm } from "./newsletter/NewsletterForm";
import { NewsletterPreview } from "./newsletter/NewsletterPreview";
import { NewsletterReport } from "./newsletter/NewsletterReport";
import { type LetterAction, useNewsletterDraft } from "./newsletter/useNewsletterDraft";
import { newsletterTone, segmentIdOf, useNewsletters } from "./useNewsletters";

const text = marketingPage.newsletters;
const editor = text.editor;
const back = { to: paths.admin("marketing"), label: marketingPage.back };

type EditorProps = { letter?: Newsletter; preset: string; now: Date };

function Editor({ letter, preset, now }: EditorProps) {
  const navigate = useNavigate();
  const newsletters = useNewsletters(now);
  const draft = useNewsletterDraft(letter, segmentIdOf(preset), now);
  const reach = newsletters.reach(draft.segment);

  const act = (action: LetterAction) => {
    const entry = draft.build(action, reach);
    if (!entry) return;
    newsletters.save(entry);
    const message = {
      draft: editor.saved,
      scheduled: editor.scheduled,
      sent: editor.sent(reach),
    }[entry.status];
    toast.success(message);
    navigate(back.to);
  };

  const remove = letter
    ? () => {
        newsletters.remove(letter.id);
        toast.success(editor.removed);
        navigate(back.to);
      }
    : undefined;

  return (
    <div className="grid grid-cols-page items-start gap-4 max-xl:grid-cols-one">
      <NewsletterForm draft={draft} reach={reach} now={now} onAction={act} onRemove={remove} />
      <NewsletterPreview subject={draft.subject} body={draft.body} />
    </div>
  );
}

function Screen({ id, preset, now }: { id?: string; preset: string; now: Date }) {
  const { letters } = useNewsletters(now);
  const letter = letters.find((item) => item.id === id);

  if (id && !letter)
    return (
      <EmptyState
        title={editor.notFound}
        action={
          <Button variant="outline" asChild>
            <Link to={back.to}>{back.label}</Link>
          </Button>
        }
      />
    );

  return (
    <>
      <PageHeader
        back={back}
        title={letter ? letter.subject : editor.newTitle}
        meta={
          letter && (
            <StatusBadge tone={newsletterTone[letter.status]}>
              {text.status[letter.status]}
            </StatusBadge>
          )
        }
      />
      {letter?.status === "sent" ? (
        <NewsletterReport letter={letter} />
      ) : (
        <Editor letter={letter} preset={preset} now={now} />
      )}
    </>
  );
}

export function NewsletterEdit({ id, preset = "" }: ScreenProps & { preset?: string }) {
  const now = useNow();
  return now ? <Screen id={id} preset={preset} now={now} /> : null;
}
