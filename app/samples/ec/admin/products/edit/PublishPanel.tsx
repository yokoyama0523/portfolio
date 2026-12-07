import { useId } from "react";
import { Field, FieldContent, FieldDescription, FieldLabel } from "../../../components/ui/field";
import { RadioGroup, RadioGroupItem } from "../../../components/ui/radio-group";
import { productsPage } from "../../../content/office/products";
import type { ProductStatus } from "../../../store/office/types";
import { PageBlock } from "../../page/PageBlock";
import type { ProductEditor } from "./useProductEditor";

const text = productsPage.edit;
const statuses = Object.keys(productsPage.status) as ProductStatus[];

export function PublishPanel({ editor }: { editor: ProductEditor }) {
  const formId = useId();
  return (
    <PageBlock title={text.publish}>
      <RadioGroup
        aria-label={text.publish}
        value={editor.draft.status}
        onValueChange={(value) => editor.set("status", value as ProductStatus)}
        className="gap-4"
      >
        {statuses.map((status) => (
          <Field key={status} orientation="horizontal" className="items-start">
            <RadioGroupItem id={`${formId}-${status}`} value={status} className="mt-0.5" />
            <FieldContent>
              <FieldLabel htmlFor={`${formId}-${status}`}>{productsPage.status[status]}</FieldLabel>
              <FieldDescription>{productsPage.statusNote[status]}</FieldDescription>
            </FieldContent>
          </Field>
        ))}
      </RadioGroup>
    </PageBlock>
  );
}
