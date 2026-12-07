import { useId } from "react";
import { toast } from "sonner";
import { Button } from "../../../components/ui/button";
import { Label } from "../../../components/ui/label";
import { Textarea } from "../../../components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "../../../components/ui/toggle-group";
import { customersPage } from "../../../content/office/customers";
import { PageBlock } from "../../page/PageBlock";
import { useNotes } from "../useNotes";

const text = customersPage.detail;

export function NotesPanel({ email }: { email: string }) {
  const notes = useNotes(email);
  const tagsId = useId();
  return (
    <PageBlock title={text.memo}>
      <div className="grid gap-4">
        <Textarea
          aria-label={text.memo}
          placeholder={text.memoPlaceholder}
          value={notes.memo}
          onChange={(event) => notes.setMemo(event.target.value)}
        />
        <div className="grid gap-2">
          <Label id={tagsId}>{text.tags}</Label>
          <ToggleGroup
            type="multiple"
            variant="outline"
            size="sm"
            aria-labelledby={tagsId}
            value={notes.tags}
            onValueChange={notes.setTags}
            spacing={1}
            className="flex-wrap"
          >
            {notes.options.map((tag) => (
              <ToggleGroupItem
                key={tag}
                value={tag}
                className="rounded-full state-on:bg-primary state-on:text-primary-foreground"
              >
                {tag}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="justify-self-end"
          disabled={!notes.dirty}
          onClick={() => {
            notes.save();
            toast.success(text.saved);
          }}
        >
          {text.save}
        </Button>
      </div>
    </PageBlock>
  );
}
