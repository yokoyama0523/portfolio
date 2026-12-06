import { AddressPane } from "../checkout/AddressPane";
import { ConfirmPane } from "../checkout/ConfirmPane";
import { DeliveryPane } from "../checkout/DeliveryPane";
import { DonePane } from "../checkout/DonePane";
import { PaymentPane } from "../checkout/PaymentPane";
import { Summary } from "../checkout/Summary";
import { step as stepItem, steps } from "../checkout/ui";
import { STEP, useCheckout } from "../checkout/useCheckout";
import { StepIndicator } from "../components/form/StepIndicator";
import { Header } from "../components/Header";
import { checkoutPage as text } from "../content/checkout";
import { pageMeta } from "../lib/meta";
import { title, wrap } from "../ui";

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
      <main className={`${wrap} pb-foot`}>
        {form.placed ? (
          <DonePane order={form.placed} form={form} />
        ) : (
          <>
            <h1 className={title}>{text.title}</h1>
            <div className="mt-3 grid grid-cols-checkout items-start gap-lay max-md:grid-cols-one">
              <div>
                <StepIndicator
                  labels={text.steps}
                  step={form.step}
                  format={text.stepLabel}
                  className={steps}
                  itemClassName={stepItem}
                />
                <form onSubmit={form.submit} noValidate>
                  <Pane form={form} />
                </form>
              </div>
              <Summary form={form} />
            </div>
          </>
        )}
      </main>
    </>
  );
}
