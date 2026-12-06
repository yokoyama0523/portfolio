import { useState } from "react";
import { mailSample, mailSeeds, settingsPage } from "../../content/office/settings";
import { useOffice } from "../../store/office/OfficeContext";
import type { MailTemplate } from "../../store/office/types";
import { useToast } from "../../ui/ToastContext";
import { BackIcon } from "../Icons";
import { Field, Lead, Panel, Toggle } from "../kit";
import { control, mute, primary, quiet, secondary } from "../ui";

const text = settingsPage.mail;

const fill = (value: string) =>
  value.replace(/\{\{(\w+)\}\}/g, (match, key: string) => mailSample[key] ?? match);

const keysOf = (value: string) => [
  ...new Set([...value.matchAll(/\{\{(\w+)\}\}/g)].map((m) => m[1])),
];

function Editor({ mail, onDone }: { mail: MailTemplate; onDone: () => void }) {
  const office = useOffice();
  const toast = useToast();
  const seed = mailSeeds.find((item) => item.id === mail.id);
  const [subject, setSubject] = useState(mail.subject);
  const [body, setBody] = useState(mail.body);
  const dirty = subject !== mail.subject || body !== mail.body;
  const save = (changes: Partial<MailTemplate>) =>
    office.update("mails", (list) =>
      list.map((item) => (item.id === mail.id ? { ...item, ...changes } : item)),
    );
  return (
    <div className="grid grid-cols-two items-start gap-4 max-md:grid-cols-one">
      <Panel title={seed?.name}>
        <div className="grid grid-cols-one gap-4">
          <Field label={text.subject}>
            <input
              className={control}
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
            />
          </Field>
          <Field label={text.body}>
            <textarea
              className={`${control} h-auto min-h-80 py-2 font-en leading-relaxed`}
              value={body}
              onChange={(event) => setBody(event.target.value)}
            />
          </Field>
          <div>
            <p className={`${mute} mb-1.5`}>{text.variables}</p>
            <p className="flex flex-wrap gap-1.5">
              {keysOf(seed?.body ?? body).map((key) => (
                <code key={key} className="rounded-tab bg-admin-bg px-1.5 py-0.5 font-en text-11">
                  {`{{${key}}}`}
                </code>
              ))}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 border-t border-line pt-4">
            {seed && (
              <button
                type="button"
                className={quiet}
                onClick={() => {
                  setSubject(seed.subject);
                  setBody(seed.body);
                  toast(text.restored);
                }}
              >
                {text.restore}
              </button>
            )}
            <span className="flex-1" />
            <button type="button" className={secondary} onClick={() => toast(text.tested)}>
              {text.test}
            </button>
            <button
              type="button"
              className={primary}
              disabled={!dirty}
              onClick={() => {
                save({ subject, body });
                toast(settingsPage.saved);
                onDone();
              }}
            >
              {settingsPage.save}
            </button>
          </div>
        </div>
      </Panel>
      <Panel title={text.preview} className="sticky top-24 max-md:static">
        <p className={`${mute} mb-3`}>{text.previewNote}</p>
        <div className="rounded-tab border border-line">
          <div className="grid gap-0.5 border-b border-line px-4 py-3">
            <span className={`${mute} font-en`}>
              {text.senderName} &lt;{text.senderAddress}&gt;
            </span>
            <span className="text-13 font-medium">{fill(subject)}</span>
          </div>
          <p className="px-4 py-4 text-12.5 leading-cozy whitespace-pre-wrap">{fill(body)}</p>
        </div>
      </Panel>
    </div>
  );
}

export function MailSettings() {
  const office = useOffice();
  const [open, setOpen] = useState<string | null>(null);
  const mails = office.data?.mails ?? [];
  const editing = mails.find((mail) => mail.id === open);
  if (editing)
    return (
      <>
        <button type="button" className={`${quiet} mb-3`} onClick={() => setOpen(null)}>
          <BackIcon className="size-3.5" />
          {text.back}
        </button>
        <Editor key={editing.id} mail={editing} onDone={() => setOpen(null)} />
      </>
    );
  return (
    <>
      <Lead>{text.lead}</Lead>
      <Panel className="mb-4">
        <p className="flex flex-wrap items-center gap-3 text-12.5">
          <span className={mute}>{text.sender}</span>
          <span>{text.senderName}</span>
          <span className="font-en text-mute">{text.senderAddress}</span>
        </p>
      </Panel>
      <Panel flush>
        <ul className="grid">
          {mails.map((mail) => {
            const seed = mailSeeds.find((item) => item.id === mail.id);
            return (
              <li
                key={mail.id}
                className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-line px-5 py-3.5 last:border-b-0"
              >
                <span className="grid min-w-0 flex-1 basis-64 gap-0.5">
                  <span className="text-13">{seed?.name ?? mail.id}</span>
                  <span className={mute}>{seed?.when}</span>
                </span>
                <Toggle
                  checked={mail.enabled}
                  label={<span className="text-12">{mail.enabled ? text.on : text.off}</span>}
                  onChange={(enabled) =>
                    office.update("mails", (list) =>
                      list.map((item) => (item.id === mail.id ? { ...item, enabled } : item)),
                    )
                  }
                />
                <button
                  type="button"
                  className={`${secondary} h-8 px-3`}
                  onClick={() => setOpen(mail.id)}
                >
                  {text.edit}
                </button>
              </li>
            );
          })}
        </ul>
      </Panel>
    </>
  );
}
