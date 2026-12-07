import { useId } from "react";
import { Field, FieldLabel } from "../../../components/ui/field";
import { RadioGroup, RadioGroupItem } from "../../../components/ui/radio-group";
import { Textarea } from "../../../components/ui/textarea";
import { ordersPage } from "../../../content/office/orders";
import type { Payment } from "../../../store/types";
import { FormRow } from "../../common/FormRow";
import { PageBlock } from "../../page/PageBlock";
import type { OrderDraft } from "./useOrderDraft";

const text = ordersPage.create;

export function PaymentPanel({ payment }: { payment: OrderDraft["payment"] }) {
  const formId = useId();
  return (
    <PageBlock title={text.payment}>
      <div className="grid gap-5">
        <RadioGroup
          aria-label={text.payment}
          value={payment.pay}
          onValueChange={(value) => payment.setPay(value as Payment)}
        >
          {payment.methods.map((method) => (
            <Field key={method.value} orientation="horizontal">
              <RadioGroupItem id={`${formId}-${method.value}`} value={method.value} />
              <FieldLabel htmlFor={`${formId}-${method.value}`} className="font-normal">
                {method.label}
              </FieldLabel>
            </Field>
          ))}
        </RadioGroup>
        <FormRow id={`${formId}-memo`} label={text.memo}>
          <Textarea
            id={`${formId}-memo`}
            value={payment.memo}
            onChange={(event) => payment.setMemo(event.target.value)}
          />
        </FormRow>
      </div>
    </PageBlock>
  );
}
