import { Link } from "react-router";
import { StepIndicator } from "~/samples/shared/form/StepIndicator";
import { sampleMeta } from "~/samples/shared/meta";
import { ConfirmPane } from "../checkout/ConfirmPane";
import { DeliveryPane } from "../checkout/DeliveryPane";
import { DonePane } from "../checkout/DonePane";
import { ExtrasPane } from "../checkout/ExtrasPane";
import { Side } from "../checkout/Side";
import { step, steps } from "../checkout/ui";
import { STEP, useCheckout } from "../checkout/useCheckout";
import { checkout } from "../content/checkout";
import { store } from "../content/store";
import { logo } from "../ui";

export const meta = () => sampleMeta("ceramic", checkout.meta);

export const handle = { root: "leading-loose" };

const panes = {
  [STEP.delivery]: DeliveryPane,
  [STEP.extras]: ExtrasPane,
  [STEP.confirm]: ConfirmPane,
  [STEP.done]: DonePane,
};

export default function CeramicCheckout() {
  const form = useCheckout();
  const Pane = panes[form.step as keyof typeof panes];
  return (
    <>
      <header className="flex items-center justify-between border-b border-line px-gut-sm py-5.5">
        <Link className={`${logo} text-20`} to={store.paths.home}>
          {store.name}
        </Link>
        <small className="text-11 tracking-16 text-sumi-2">{checkout.sub}</small>
      </header>
      <main className="mx-auto grid max-w-page grid-cols-main items-start gap-main px-gut-sm pt-10 pb-30 max-md:grid-cols-one">
        <div>
          <h1 className="mb-1.5 font-min text-26 font-normal tracking-24">{checkout.title}</h1>
          <p className="mb-6.5 text-sumi-2">{checkout.lead}</p>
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
      <footer className="px-gut-sm pb-12 text-center text-11 tracking-14 text-sumi-2">
        {checkout.footer}
      </footer>
    </>
  );
}
