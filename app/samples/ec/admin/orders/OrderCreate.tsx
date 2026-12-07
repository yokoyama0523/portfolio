import { useNavigate } from "react-router";
import { toast } from "sonner";
import { Button } from "../../components/ui/button";
import { ordersPage } from "../../content/office/orders";
import { paths } from "../../content/paths";
import { Page } from "../page/Page";
import { PageActionBar } from "../page/PageActionBar";
import { PageBlock } from "../page/PageBlock";
import { PageDescription } from "../page/PageDescription";
import { PageLayout } from "../page/PageLayout";
import { PageTitle } from "../page/PageTitle";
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

function Form({ title, now, preset }: { title: string; now: Date; preset: string }) {
  const navigate = useNavigate();
  const draft = useOrderDraft(now, preset);
  const submit = () => {
    const no = draft.submit();
    if (!no) return;
    toast.success(text.done(no));
    navigate(paths.admin("orders", "detail", no));
  };
  return (
    <Page>
      <PageTitle>{title}</PageTitle>
      <PageDescription>{text.lead}</PageDescription>
      <PageActionBar>
        <Button onClick={submit}>{text.submit}</Button>
      </PageActionBar>
      <PageLayout>
        <PageBlock column="main" layout="bare">
          <div className="space-y-4">
            <LinesPanel lines={draft.lines} />
            <DeliveryPanel delivery={draft.delivery} />
            <PaymentPanel payment={draft.payment} />
          </div>
        </PageBlock>
        <PageBlock column="side" layout="bare">
          <div className="space-y-4">
            <SummaryPanel draft={draft} />
            <CustomerPanel customer={draft.customer} />
            <AddressPanel address={draft.address} />
          </div>
        </PageBlock>
      </PageLayout>
    </Page>
  );
}

export function OrderCreate({ title, id }: ScreenProps) {
  const now = useNow();
  return now ? (
    <Form title={title} now={now} preset={id ?? ""} />
  ) : (
    <Page>
      <PageTitle>{title}</PageTitle>
    </Page>
  );
}
