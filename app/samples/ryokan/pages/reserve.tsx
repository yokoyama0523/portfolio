import { StepIndicator } from "../components/form/StepIndicator";
import { reserve } from "../content/reserve";
import type { ChromeHandle } from "../lib/chrome";
import { pageMeta } from "../lib/meta";
import { ConfirmPane } from "../reserve/ConfirmPane";
import { DonePane } from "../reserve/DonePane";
import { GuestPane } from "../reserve/GuestPane";
import { Header } from "../reserve/Header";
import { RoomPane } from "../reserve/RoomPane";
import { StayPane } from "../reserve/StayPane";
import { step, steps } from "../reserve/ui";
import { STEP, useStayForm } from "../reserve/useStayForm";

export const meta = () => pageMeta(reserve.meta);

export const handle: ChromeHandle = { text: "form" };

const panes = {
  [STEP.stay]: StayPane,
  [STEP.room]: RoomPane,
  [STEP.guest]: GuestPane,
  [STEP.confirm]: ConfirmPane,
  [STEP.done]: DonePane,
};

export default function RyokanReserve() {
  const form = useStayForm();
  const Pane = panes[form.step as keyof typeof panes];
  return (
    <>
      <Header />
      <main className="mx-auto max-w-main px-gut pt-12 pb-30">
        <h1 className="mb-2 font-min text-h1 font-normal tracking-24">{reserve.title}</h1>
        <p className="mb-8.5 text-fg-2">{reserve.lead}</p>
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
      <footer className="px-gut pb-12 text-center text-11 text-fg-2">{reserve.footer}</footer>
    </>
  );
}
