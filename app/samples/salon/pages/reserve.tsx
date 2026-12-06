import { StepIndicator } from "../components/form/StepIndicator";
import { reserve } from "../content/reserve";
import type { ChromeHandle } from "../lib/chrome";
import { pageMeta } from "../lib/meta";
import { ConfirmPane } from "../reserve/ConfirmPane";
import { ContactPane } from "../reserve/ContactPane";
import { DatePane } from "../reserve/DatePane";
import { DonePane } from "../reserve/DonePane";
import { Header } from "../reserve/Header";
import { MenuPane } from "../reserve/MenuPane";
import { StylistPane } from "../reserve/StylistPane";
import { step, steps } from "../reserve/ui";
import { STEP, useReserveForm } from "../reserve/useReserveForm";

export const meta = () => pageMeta(reserve.meta);

export const handle: ChromeHandle = { text: "form" };

const panes = {
  [STEP.menu]: MenuPane,
  [STEP.stylist]: StylistPane,
  [STEP.date]: DatePane,
  [STEP.contact]: ContactPane,
  [STEP.confirm]: ConfirmPane,
  [STEP.done]: DonePane,
};

export default function SalonReserve() {
  const form = useReserveForm();
  const Pane = panes[form.step as keyof typeof panes];
  return (
    <>
      <Header />
      <main className="mx-auto max-w-form px-gut-wide pt-11 pb-30">
        <h1 className="mb-1.5 font-en text-40 leading-none font-bold font-stretch-125% tracking-n3">
          {reserve.title}
        </h1>
        <p className="mb-7.5 text-mute">{reserve.lead}</p>
        <StepIndicator
          labels={reserve.steps}
          step={form.step}
          format={reserve.stepLabel}
          className={steps}
          itemClassName={step}
        />
        <form noValidate onSubmit={form.submit}>
          <Pane form={form} />
        </form>
      </main>
      <footer className="px-gut-wide pb-12 text-center text-11 text-mute">{reserve.footer}</footer>
    </>
  );
}
