import { Button } from "../../../components/ui/button";
import { ordersPage } from "../../../content/office/orders";
import { yen } from "../../../store/pricing";
import { Panel } from "../../common/Panel";
import { OrderAmounts } from "../OrderAmounts";
import type { OrderDraft } from "./useOrderDraft";

const text = ordersPage.create;

type Props = { draft: OrderDraft; onSubmit: () => void };

export function SummaryPanel({ draft, onSubmit }: Props) {
  const { totals } = draft;
  const problem = totals.overLimit
    ? text.overLimit(yen(draft.payLimit))
    : draft.missing
      ? text.missing
      : "";
  return (
    <Panel title={text.summary} className="sticky top-20 max-lg:static">
      <div className="grid gap-4">
        <OrderAmounts order={{ ...totals, discount: 0, coupon: "" }} shipUnknown={!totals.quote} />
        {problem && (
          <p role="alert" className="text-sm text-destructive">
            {problem}
          </p>
        )}
        <Button className="w-full" onClick={onSubmit}>
          {text.submit}
        </Button>
      </div>
    </Panel>
  );
}
