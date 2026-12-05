import { Link } from "react-router";
import { StepIndicator } from "~/samples/shared/form/StepIndicator";
import { sampleMeta } from "~/samples/shared/meta";
import { ConfirmPane } from "../checkout/ConfirmPane";
import { DeliveryPane } from "../checkout/DeliveryPane";
import { DonePane } from "../checkout/DonePane";
import { PaymentPane } from "../checkout/PaymentPane";
import { Side } from "../checkout/Side";
import { step, steps } from "../checkout/ui";
import { STEP, useCheckout } from "../checkout/useCheckout";
import { checkout } from "../content/checkout";
import { store } from "../content/store";

export const meta = () => sampleMeta("coffee", checkout.meta);

export const handle = { root: "font-maru text-13.5 leading-body" };

const panes = {
  [STEP.delivery]: DeliveryPane,
  [STEP.payment]: PaymentPane,
  [STEP.confirm]: ConfirmPane,
  [STEP.done]: DonePane,
};

export default function CoffeeCheckout() {
  const form = useCheckout();
  const Pane = panes[form.step as keyof typeof panes];
  const mode = form.subscribing ? checkout.subscription : checkout.order;
  return (
    <>
      <header className="flex items-center justify-between border-b border-line px-gut-sm py-5">
        <Link className="font-en text-20 font-semibold" to={store.paths.home}>
          {store.name}
        </Link>
        <small className="text-11.5 text-fg-2">{checkout.secure}</small>
      </header>
      <main className="mx-auto grid max-w-main grid-cols-main items-start gap-split px-gut-sm pt-10 pb-30 max-md:grid-cols-one">
        <div>
          <h1 className="mb-1.5 font-en text-36 leading-snug font-medium">{mode.title}</h1>
          <p className="mb-6.5 text-fg-2">{mode.lead}</p>
          <StepIndicator
            labels={checkout.steps}
            step={form.step}
            format={checkout.stepLabel}
            className={steps}
            itemClassName={step}
          />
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
