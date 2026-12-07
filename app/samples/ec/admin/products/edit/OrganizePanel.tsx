import { useId } from "react";
import { Badge } from "../../../components/ui/badge";
import { Input } from "../../../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../components/ui/select";
import { productsPage } from "../../../content/office/products";
import { FormRow } from "../../common/FormRow";
import { PageBlock } from "../../page/PageBlock";
import type { ProductEditor } from "./useProductEditor";

const text = productsPage.edit;

export function OrganizePanel({ editor }: { editor: ProductEditor }) {
  const formId = useId();
  const { draft, set } = editor;
  return (
    <PageBlock title={text.organize}>
      <div className="grid gap-4">
        <FormRow id={`${formId}-category`} label={text.category}>
          <Select value={draft.category} onValueChange={(value) => set("category", value)}>
            <SelectTrigger id={`${formId}-category`} className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {editor.categories.map((item) => (
                <SelectItem key={item.id} value={item.id}>
                  {item.ja}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FormRow>
        <FormRow id={`${formId}-code`} label={text.code}>
          <Input
            id={`${formId}-code`}
            className="font-en"
            value={draft.code}
            onChange={(event) => set("code", event.target.value)}
          />
        </FormRow>
        <FormRow id={`${formId}-tags`} label={text.tags} hint={text.tagsHint}>
          <Input
            id={`${formId}-tags`}
            value={editor.tagText}
            onChange={(event) => editor.setTags(event.target.value)}
          />
        </FormRow>
        {draft.tags.length > 0 && (
          <p className="flex flex-wrap gap-1.5">
            {draft.tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </p>
        )}
      </div>
    </PageBlock>
  );
}
