import { useId } from "react";
import { officeCommon } from "../../../content/office/nav";
import { productsPage } from "../../../content/office/products";
import { yen } from "../../../store/pricing";
import { FormRow } from "../../common/FormRow";
import { NumberInput } from "../../common/NumberInput";
import { PageBlock } from "../../page/PageBlock";
import { marginOf, profitOf } from "../productMeta";
import type { ProductEditor } from "./useProductEditor";

const text = productsPage.edit;

export function PricingPanel({ editor }: { editor: ProductEditor }) {
  const formId = useId();
  const { draft, set } = editor;
  return (
    <PageBlock title={text.pricing}>
      <div className="grid items-start gap-6 @md:grid-cols-3">
        <FormRow id={`${formId}-price`} label={text.price}>
          <NumberInput
            id={`${formId}-price`}
            value={draft.price}
            onChange={(value) => set("price", value)}
            unit={officeCommon.yen}
          />
        </FormRow>
        <FormRow id={`${formId}-cost`} label={text.cost}>
          <NumberInput
            id={`${formId}-cost`}
            value={draft.cost}
            onChange={(value) => set("cost", value)}
            unit={officeCommon.yen}
          />
        </FormRow>
        <div className="grid content-start gap-2">
          <span className="text-sm font-medium">{text.margin}</span>
          <span className="flex h-9 items-center font-en text-sm tabular-nums">
            {draft.price
              ? text.marginValue(yen(profitOf(draft)), marginOf(draft))
              : officeCommon.none}
          </span>
        </div>
      </div>
    </PageBlock>
  );
}
