import { useId } from "react";
import { toast } from "sonner";
import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Textarea } from "../../../components/ui/textarea";
import { settingsPage } from "../../../content/office/settings";
import type { MailTemplate } from "../../../store/office/types";
import { FormRow } from "../../common/FormRow";
import { LeaveGuard } from "../../common/LeaveGuard";
import { Panel } from "../../common/Panel";
import { SaveBar } from "../../common/SaveBar";
import { useMailEditor } from "./useMailEditor";

const text = settingsPage.mail;

type Props = { mail: MailTemplate; onSave: (changes: Partial<MailTemplate>) => void };

export function MailEditor({ mail, onSave }: Props) {
  const formId = useId();
  const editor = useMailEditor(mail, onSave);
  return (
    <>
      <div className="grid grid-cols-two items-start gap-4 max-md:grid-cols-one">
        <Panel
          action={
            <div className="flex gap-2">
              {editor.seed && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    editor.restore();
                    toast.success(text.restored);
                  }}
                >
                  {text.restore}
                </Button>
              )}
              <Button variant="outline" size="sm" onClick={() => toast.success(text.tested)}>
                {text.test}
              </Button>
            </div>
          }
          title={editor.seed?.when}
        >
          <div className="grid gap-4">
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
            <div className="grid gap-2">
              <p className="text-sm text-muted-foreground">{text.variables}</p>
              <ul className="flex flex-wrap gap-1.5">
                {editor.placeholders.map((key) => (
                  <li key={key}>
                    <Badge variant="outline" className="font-en">{`{{${key}}}`}</Badge>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Panel>
        <Panel
          title={text.preview}
          description={text.previewNote}
          className="sticky top-20 max-md:static"
        >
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
        </Panel>
      </div>
      <SaveBar
        dirty={editor.dirty}
        onDiscard={editor.reset}
        onSave={() => {
          editor.save();
          toast.success(settingsPage.saved);
        }}
      />
      <LeaveGuard when={editor.dirty} />
    </>
  );
}
