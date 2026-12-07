import { marketingPage } from "../../../content/office/marketing";
import { paths } from "../../../content/paths";
import { PageBlock } from "../../page/PageBlock";
import { fillLetter } from "../useNewsletters";

const editor = marketingPage.newsletters.editor;

export function NewsletterPreview({ subject, body }: { subject: string; body: string }) {
  return (
    <PageBlock title={editor.preview}>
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
    </PageBlock>
  );
}
