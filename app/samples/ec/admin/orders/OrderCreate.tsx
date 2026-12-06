import { useNavigate } from "react-router";
import { toast } from "sonner";
import { ordersPage } from "../../content/office/orders";
import { paths } from "../../content/paths";
import { PageHeader } from "../common/PageHeader";
import type { ScreenProps } from "../screens";
import { useNow } from "../useNow";
import { AddressPanel } from "./create/AddressPanel";
import { CustomerPanel } from "./create/CustomerPanel";
import { DeliveryPanel } from "./create/DeliveryPanel";
import { LinesPanel } from "./create/LinesPanel";
import { PaymentPanel } from "./create/PaymentPanel";
import { SummaryPanel } from "./create/SummaryPanel";
import { useOrderDraft } from "./create/useOrderDraft";

const text = ordersPage.create;

function Form({ now, preset }: { now: Date; preset: string }) {
  const navigate = useNavigate();
  const draft = useOrderDraft(now, preset);
  const submit = () => {
    const no = draft.submit();
    if (!no) return;
    toast.success(text.done(no));
    navigate(paths.admin("orders", "detail", no));
  };
  return (
    <div className="grid grid-cols-page items-start gap-4 max-lg:grid-cols-one">
      <div className="grid gap-4">
        <CustomerPanel customer={draft.customer} />
        <AddressPanel address={draft.address} />
        <LinesPanel lines={draft.lines} />
        <DeliveryPanel delivery={draft.delivery} />
        <PaymentPanel payment={draft.payment} />
      </div>
      <SummaryPanel draft={draft} onSubmit={submit} />
    </div>
  );
}

export function OrderCreate({ title, id }: ScreenProps) {
  const now = useNow();
  return (
    <>
      <PageHeader
        title={title}
        description={text.lead}
        back={{ to: paths.admin("orders"), label: ordersPage.detail.back }}
      />
      {now && <Form now={now} preset={id ?? ""} />}
    </>
  );
}
