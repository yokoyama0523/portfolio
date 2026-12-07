import { useId } from "react";
import { Input } from "../../../components/ui/input";
import { Textarea } from "../../../components/ui/textarea";
import { productsPage } from "../../../content/office/products";
import { FormRow } from "../../common/FormRow";
import { PageBlock } from "../../page/PageBlock";
import type { ProductEditor } from "./useProductEditor";

const text = productsPage.edit;
const SEO_TITLE = 32;
const SEO_DESCRIPTION = 120;

export function SeoPanel({ editor }: { editor: ProductEditor }) {
  const formId = useId();
  const { draft, set } = editor;
  return (
    <PageBlock title={text.seo}>
      <div className="grid gap-4">
        <FormRow
          id={`${formId}-title`}
          label={text.seoTitle}
          hint={text.chars(draft.seoTitle.length, SEO_TITLE)}
        >
          <Input
            id={`${formId}-title`}
            value={draft.seoTitle}
            onChange={(event) => set("seoTitle", event.target.value)}
          />
        </FormRow>
        <FormRow
          id={`${formId}-description`}
          label={text.seoDescription}
          hint={text.chars(draft.seoDescription.length, SEO_DESCRIPTION)}
        >
          <Textarea
            id={`${formId}-description`}
            value={draft.seoDescription}
            onChange={(event) => set("seoDescription", event.target.value)}
          />
        </FormRow>
        <figure className="grid gap-0.5 rounded-md border px-4 py-3">
          <figcaption className="mb-2 text-xs text-muted-foreground">{text.seoPreview}</figcaption>
          <p className="font-en text-xs text-muted-foreground">
            {text.seoPath(editor.id || "new")}
          </p>
          <p className="truncate text-base text-preparing">{draft.seoTitle || draft.name}</p>
          <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
            {draft.seoDescription || draft.description}
          </p>
        </figure>
      </div>
    </PageBlock>
  );
}
