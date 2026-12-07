import { toast } from "sonner";
import { Button } from "../../components/ui/button";
import { Textarea } from "../../components/ui/textarea";
import { adminPage } from "../../content/admin";
import { useDraft } from "../../hooks/useDraft";
import { type Kind, officeActions } from "../../store/office";
import { Panel } from "../page/Panel";

const text = adminPage.memo;

type Props = { kind: Kind; id: string; memo: string };

export function MemoPanel({ kind, id, memo }: Props) {
  const draft = useDraft(memo);
  const save = () => {
    officeActions.saveMemo(kind, id, draft.value);
    draft.reset();
    toast.success(text.saved);
  };
  return (
    <Panel title={text.title} description={text.description}>
      <div className="grid gap-3">
        <Textarea
          aria-label={text.title}
          placeholder={text.placeholder}
          value={draft.value}
          onChange={(event) => draft.set(event.target.value)}
          className="min-h-24"
        />
        <div className="flex justify-end gap-2">
          {draft.dirty && (
            <Button variant="ghost" size="sm" onClick={draft.reset}>
              {adminPage.common.discard}
            </Button>
          )}
          <Button size="sm" disabled={!draft.dirty} onClick={save}>
            {adminPage.common.save}
          </Button>
        </div>
      </div>
    </Panel>
  );
}
