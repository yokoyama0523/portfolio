import type { ReactNode } from "react";
import { Link, useNavigate } from "react-router";
import { toast } from "sonner";
import { Button } from "../../components/ui/button";
import { marketingPage } from "../../content/office/marketing";
import { paths } from "../../content/paths";
import type { Newsletter } from "../../store/office/types";
import { ConfirmButton } from "../common/ConfirmButton";
import { EmptyState } from "../common/EmptyState";
import { StatusBadge } from "../common/StatusBadge";
import { Page } from "../page/Page";
import { PageActionBar } from "../page/PageActionBar";
import { PageBlock } from "../page/PageBlock";
import { PageLayout } from "../page/PageLayout";
import { PageTitle } from "../page/PageTitle";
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

type EditorProps = { title: ReactNode; letter?: Newsletter; preset: string; now: Date };

function Editor({ title, letter, preset, now }: EditorProps) {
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
    <Page>
      {title}
      <PageActionBar>
        {remove && (
          <ConfirmButton
            title={editor.remove}
            description={editor.removeConfirm}
            confirm={editor.remove}
            destructive
            onConfirm={remove}
          >
            <Button variant="ghost" className="text-destructive hover:text-destructive">
              {editor.remove}
            </Button>
          </ConfirmButton>
        )}
        <Button variant="outline" onClick={() => act("draft")}>
          {editor.draft}
        </Button>
        <Button onClick={() => act("send")}>
          {draft.timing === "later" ? editor.schedule : editor.send}
        </Button>
      </PageActionBar>
      <PageLayout>
        <PageBlock column="main" layout="bare">
          <NewsletterForm draft={draft} reach={reach} now={now} />
        </PageBlock>
        <PageBlock column="side" layout="bare">
          <NewsletterPreview subject={draft.subject} body={draft.body} />
        </PageBlock>
      </PageLayout>
    </Page>
  );
}

function Screen({ id, preset, now }: { id?: string; preset: string; now: Date }) {
  const { letters } = useNewsletters(now);
  const letter = letters.find((item) => item.id === id);

  if (id && !letter)
    return (
      <Page>
        <PageTitle>{back.label}</PageTitle>
        <EmptyState
          title={editor.notFound}
          action={
            <Button variant="outline" asChild>
              <Link to={back.to}>{back.label}</Link>
            </Button>
          }
        />
      </Page>
    );

  const title = (
    <PageTitle>
      {letter ? letter.subject : editor.newTitle}
      {letter && (
        <StatusBadge tone={newsletterTone[letter.status]}>{text.status[letter.status]}</StatusBadge>
      )}
    </PageTitle>
  );

  return letter?.status === "sent" ? (
    <Page>
      {title}
      <NewsletterReport letter={letter} />
    </Page>
  ) : (
    <Editor title={title} letter={letter} preset={preset} now={now} />
  );
}

export function NewsletterEdit({ id, preset = "" }: ScreenProps & { preset?: string }) {
  const now = useNow();
  return now ? <Screen id={id} preset={preset} now={now} /> : null;
}
