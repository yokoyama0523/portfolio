import { marketingPage } from "../../../content/office/marketing";
import { paths } from "../../../content/paths";
import { Panel } from "../../common/Panel";
import { fillLetter } from "../useNewsletters";

const editor = marketingPage.newsletters.editor;

export function NewsletterPreview({ subject, body }: { subject: string; body: string }) {
  return (
    <Panel title={editor.preview} className="sticky top-20 max-xl:static">
      <div className="rounded-md border">
        <div className="grid gap-0.5 border-b px-4 py-3">
          <span className="font-en text-xs text-muted-foreground">{editor.from}</span>
          <span className="text-sm font-medium">{subject || editor.subject}</span>
        </div>
        <div className="px-4 py-5">
          <p className="mb-5 text-center font-display text-18 tracking-20 opsz-28">
            {editor.brand}
          </p>
          <p className="text-sm leading-relaxed whitespace-pre-wrap">
            {fillLetter(body, editor.previewName, paths.home)}
          </p>
        </div>
      </div>
    </Panel>
  );
}
