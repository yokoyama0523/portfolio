import { useId } from "react";
import { Input } from "../../../components/ui/input";
import { Textarea } from "../../../components/ui/textarea";
import { productsPage } from "../../../content/office/products";
import { FormRow } from "../../common/FormRow";
import { PageBlock } from "../../page/PageBlock";
import type { ProductEditor } from "./useProductEditor";

const text = productsPage.edit;
const details = ["material", "madeIn", "care"] as const;

export function BasicsPanel({ editor }: { editor: ProductEditor }) {
  const formId = useId();
  const { draft, set } = editor;
  return (
    <PageBlock title={text.basics}>
      <div className="grid gap-4">
        <FormRow
          id={`${formId}-name`}
          label={text.name}
          error={editor.missing ? text.needName : undefined}
        >
          <Input
            id={`${formId}-name`}
            className="font-en"
            value={draft.name}
            aria-invalid={editor.missing || undefined}
            onChange={(event) => editor.setName(event.target.value)}
          />
        </FormRow>
        <FormRow id={`${formId}-description`} label={text.description}>
          <Textarea
            id={`${formId}-description`}
            className="min-h-32"
            value={draft.description}
            onChange={(event) => set("description", event.target.value)}
          />
        </FormRow>
        <div className="grid items-start gap-6 @md:grid-cols-2">
          {details.map((key) => (
            <FormRow
              key={key}
              id={`${formId}-${key}`}
              label={text[key]}
              className={key === "care" ? "col-span-full" : undefined}
            >
              <Input
                id={`${formId}-${key}`}
                value={draft[key]}
                onChange={(event) => set(key, event.target.value)}
              />
            </FormRow>
          ))}
        </div>
      </div>
    </PageBlock>
  );
}
