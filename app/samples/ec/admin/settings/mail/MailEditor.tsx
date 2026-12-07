import { useId } from "react";
import { toast } from "sonner";
import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { DropdownMenuItem } from "../../../components/ui/dropdown-menu";
import { Input } from "../../../components/ui/input";
import { Textarea } from "../../../components/ui/textarea";
import { officeCommon } from "../../../content/office/nav";
import { settingsPage } from "../../../content/office/settings";
import type { MailTemplate } from "../../../store/office/types";
import { FormRow } from "../../common/FormRow";
import { LeaveGuard } from "../../common/LeaveGuard";
import { Page } from "../../page/Page";
import { PageActionBar } from "../../page/PageActionBar";
import { PageBlock } from "../../page/PageBlock";
import { PageLayout } from "../../page/PageLayout";
import { PageTitle } from "../../page/PageTitle";
import { useMailEditor } from "./useMailEditor";

const text = settingsPage.mail;

type Props = {
  title: string;
  mail: MailTemplate;
  onSave: (changes: Partial<MailTemplate>) => void;
};

export function MailEditor({ title, mail, onSave }: Props) {
  const formId = useId();
  const editor = useMailEditor(mail, onSave);
  return (
    <Page>
      <PageTitle>{title}</PageTitle>
      <PageActionBar
        menu={
          <>
            <DropdownMenuItem disabled={!editor.dirty} onSelect={editor.reset}>
              {officeCommon.discard}
            </DropdownMenuItem>
            {editor.seed && (
              <DropdownMenuItem
                onSelect={() => {
                  editor.restore();
                  toast.success(text.restored);
                }}
              >
                {text.restore}
              </DropdownMenuItem>
            )}
          </>
        }
      >
        <Button variant="outline" onClick={() => toast.success(text.tested)}>
          {text.test}
        </Button>
        <Button
          disabled={!editor.dirty}
          onClick={() => {
            editor.save();
            toast.success(settingsPage.saved);
          }}
        >
          {officeCommon.save}
        </Button>
      </PageActionBar>
      <PageLayout>
        <PageBlock column="main" title={editor.seed?.when}>
          <div className="grid gap-6">
            <FormRow id={`${formId}-subject`} label={text.subject}>
              <Input
                id={`${formId}-subject`}
                value={editor.draft.subject}
                onChange={(event) => editor.setSubject(event.target.value)}
              />
            </FormRow>
            <FormRow id={`${formId}-body`} label={text.body}>
              <Textarea
                id={`${formId}-body`}
                className="min-h-80 leading-relaxed"
                value={editor.draft.body}
                onChange={(event) => editor.setBody(event.target.value)}
              />
            </FormRow>
          </div>
        </PageBlock>
        <PageBlock column="main" title={text.preview} description={text.previewNote}>
          <div className="rounded-md border">
            <div className="grid gap-0.5 border-b px-4 py-3">
              <span className="font-en text-xs text-muted-foreground">
                {text.senderName} &lt;{text.senderAddress}&gt;
              </span>
              <span className="text-sm font-medium">{editor.preview.subject}</span>
            </div>
            <p className="px-4 py-4 text-sm leading-relaxed whitespace-pre-wrap">
              {editor.preview.body}
            </p>
          </div>
        </PageBlock>
        <PageBlock column="side" title={text.variables}>
          <ul className="flex flex-wrap gap-1.5">
            {editor.placeholders.map((key) => (
              <li key={key}>
                <Badge variant="outline" className="font-en">{`{{${key}}}`}</Badge>
              </li>
            ))}
          </ul>
        </PageBlock>
      </PageLayout>
      <LeaveGuard when={editor.dirty} />
    </Page>
  );
}
