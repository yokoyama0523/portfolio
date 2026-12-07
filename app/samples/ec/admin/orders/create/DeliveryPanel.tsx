import { useId } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../components/ui/select";
import { checkoutPage } from "../../../content/checkout";
import { ordersPage } from "../../../content/office/orders";
import { fromYmd, jpDate } from "../../../lib/dates";
import { FormRow } from "../../common/FormRow";
import { SwitchRow } from "../../common/SwitchRow";
import { PageBlock } from "../../page/PageBlock";
import type { OrderDraft } from "./useOrderDraft";

const text = ordersPage.create;
const none = checkoutPage.delivery.none;

export function DeliveryPanel({ delivery }: { delivery: OrderDraft["delivery"] }) {
  const formId = useId();
  const off = delivery.dates.length === 0;
  return (
    <PageBlock title={text.delivery}>
      <div className="grid gap-5">
        <div className="grid items-start gap-6 @md:grid-cols-2">
          <FormRow id={`${formId}-date`} label={text.date}>
            <Select value={delivery.date} onValueChange={delivery.setDate} disabled={off}>
              <SelectTrigger id={`${formId}-date`} className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={none}>{text.fastest}</SelectItem>
                {delivery.dates.map((day) => (
                  <SelectItem key={day} value={day}>
                    {jpDate(fromYmd(day))}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormRow>
          <FormRow id={`${formId}-time`} label={text.time}>
            <Select value={delivery.time} onValueChange={delivery.setTime} disabled={off}>
              <SelectTrigger id={`${formId}-time`} className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={none}>{none}</SelectItem>
                {delivery.slots.map((slot) => (
                  <SelectItem key={slot} value={slot}>
                    {slot}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormRow>
        </div>
        <SwitchRow checked={delivery.gift} onChange={delivery.setGift} label={text.gift} />
      </div>
    </PageBlock>
  );
}
