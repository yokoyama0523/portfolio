import type { MailTemplate } from "../../../store/office/types";
import { useDraft } from "../../useDraft";
import { fillSample, placeholdersOf, seedOf } from "../useMails";

export function useMailEditor(
  mail: MailTemplate,
  onSave: (changes: Partial<MailTemplate>) => void,
) {
  const { draft, set, setDraft, dirty, reset } = useDraft(mail);
  const seed = seedOf(mail.id);
  return {
    seed,
    draft,
    dirty,
    reset,
    setSubject: (value: string) => set("subject", value),
    setBody: (value: string) => set("body", value),
    placeholders: placeholdersOf(seed?.body ?? draft.body),
    preview: { subject: fillSample(draft.subject), body: fillSample(draft.body) },
    restore: () =>
      seed && setDraft((current) => ({ ...current, subject: seed.subject, body: seed.body })),
    save: () => onSave({ subject: draft.subject, body: draft.body }),
  };
}
