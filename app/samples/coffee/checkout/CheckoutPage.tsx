import { StepIndicator } from "../components/form/StepIndicator";
import { checkout } from "../content/checkout";
import type { Plan } from "../content/plans";
import { CheckoutHeader } from "./CheckoutHeader";
import { ConfirmPane } from "./ConfirmPane";
import { DeliveryPane } from "./DeliveryPane";
import { DonePane } from "./DonePane";
import { PaymentPane } from "./PaymentPane";
import { Side } from "./Side";
import { STEP, useCheckout } from "./useCheckout";

const panes = {
  [STEP.delivery]: DeliveryPane,
  [STEP.payment]: PaymentPane,
  [STEP.confirm]: ConfirmPane,
  [STEP.done]: DonePane,
};

export function CheckoutPage({ plan }: { plan: Plan | null }) {
  const form = useCheckout(plan);
  const Pane = panes[form.step as keyof typeof panes];
  const mode = form.subscribing ? checkout.subscription : checkout.order;
  return (
    <>
      <CheckoutHeader />
      <main className="mx-auto grid max-w-main grid-cols-main items-start gap-split px-gut-sm pt-10 pb-30 max-md:grid-cols-one">
        <div>
          <h1 className="mb-1.5 font-en text-36 leading-snug font-medium">{mode.title}</h1>
          <p className="mb-6.5 text-fg-2">{mode.lead}</p>
          <StepIndicator labels={checkout.steps} step={form.step} format={checkout.stepLabel} />
          <form noValidate onSubmit={form.submit}>
            <Pane form={form} />
          </form>
        </div>
        <Side form={form} />
      </main>
      <footer className="px-gut-sm pb-12 text-center text-11 text-fg-2">{checkout.footer}</footer>
    </>
  );
}
