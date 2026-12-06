import { AddressPane } from "../checkout/AddressPane";
import { ConfirmPane } from "../checkout/ConfirmPane";
import { DeliveryPane } from "../checkout/DeliveryPane";
import { DonePane } from "../checkout/DonePane";
import { PaymentPane } from "../checkout/PaymentPane";
import { Summary } from "../checkout/Summary";
import { STEP, useCheckout } from "../checkout/useCheckout";
import { StepIndicator } from "../components/form/StepIndicator";
import { Header } from "../components/Header";
import { PageTitle } from "../components/PageTitle";
import { Wrap } from "../components/Wrap";
import { checkoutPage as text } from "../content/checkout";
import { pageMeta } from "../lib/meta";

export const meta = () => pageMeta(text.meta);

const panes = {
  [STEP.address]: AddressPane,
  [STEP.delivery]: DeliveryPane,
  [STEP.payment]: PaymentPane,
  [STEP.confirm]: ConfirmPane,
};

export default function EcCheckout() {
  const form = useCheckout();
  const Pane = panes[form.step as keyof typeof panes];
  return (
    <>
      <Header minimal />
      <main className="pb-foot">
        <Wrap>
          {form.placed ? (
            <DonePane order={form.placed} form={form} />
          ) : (
            <>
              <PageTitle>{text.title}</PageTitle>
              <div className="mt-3 grid grid-cols-checkout items-start gap-lay max-md:grid-cols-one">
                <div>
                  <StepIndicator labels={text.steps} step={form.step} format={text.stepLabel} />
                  <form onSubmit={form.submit} noValidate>
                    <Pane form={form} />
                  </form>
                </div>
                <Summary form={form} />
              </div>
            </>
          )}
        </Wrap>
      </main>
    </>
  );
}
