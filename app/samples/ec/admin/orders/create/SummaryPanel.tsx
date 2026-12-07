import { ordersPage } from "../../../content/office/orders";
import { yen } from "../../../store/pricing";
import { PageBlock } from "../../page/PageBlock";
import { OrderAmounts } from "../OrderAmounts";
import type { OrderDraft } from "./useOrderDraft";

const text = ordersPage.create;

type Props = { draft: OrderDraft };

export function SummaryPanel({ draft }: Props) {
  const { totals } = draft;
  const problem = totals.overLimit
    ? text.overLimit(yen(draft.payLimit))
    : draft.missing
      ? text.missing
      : "";
  return (
    <PageBlock title={text.summary}>
      <div className="grid gap-4">
        <OrderAmounts order={{ ...totals, discount: 0, coupon: "" }} shipUnknown={!totals.quote} />
        {problem && (
          <p role="alert" className="text-sm text-destructive">
            {problem}
          </p>
        )}
      </div>
    </PageBlock>
  );
}
