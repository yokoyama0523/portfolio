import { Button } from "../../components/ui/button";
import { cmsPage } from "../../content/office/cms";
import { ConfirmButton } from "../common/ConfirmButton";

const editor = cmsPage.editor;

type Props = { formId: string; onCancel: () => void; onRemove?: () => void };

export function EntryDialogFooter({ formId, onCancel, onRemove }: Props) {
  return (
    <>
      {onRemove && (
        <ConfirmButton
          title={editor.remove}
          description={editor.removeConfirm}
          confirm={editor.remove}
          destructive
          onConfirm={onRemove}
        >
          <Button variant="ghost" className="mr-auto text-destructive hover:text-destructive">
            {editor.remove}
          </Button>
        </ConfirmButton>
      )}
      <Button variant="outline" onClick={onCancel}>
        {editor.cancel}
      </Button>
      <Button type="submit" form={formId}>
        {editor.save}
      </Button>
    </>
  );
}
