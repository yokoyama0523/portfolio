import { StepIndicator } from "../components/form/StepIndicator";
import { ConfirmPane } from "../consult/ConfirmPane";
import { ContactPane } from "../consult/ContactPane";
import { DonePane } from "../consult/DonePane";
import { Header } from "../consult/Header";
import { SchedulePane } from "../consult/SchedulePane";
import { TopicPane } from "../consult/TopicPane";
import { step, steps } from "../consult/ui";
import { STEP, useConsultForm } from "../consult/useConsultForm";
import { consult } from "../content/consult";
import type { ChromeHandle } from "../lib/chrome";
import { pageMeta } from "../lib/meta";

export const meta = () => pageMeta(consult.meta);

export const handle: ChromeHandle = { text: "form" };

const panes = {
  [STEP.topic]: TopicPane,
  [STEP.schedule]: SchedulePane,
  [STEP.contact]: ContactPane,
  [STEP.confirm]: ConfirmPane,
  [STEP.done]: DonePane,
};

export default function TaxConsult() {
  const form = useConsultForm();
  const Pane = panes[form.step as keyof typeof panes];
  return (
    <>
      <Header />
      <main className="mx-auto max-w-main px-gut pt-11 pb-30">
        <h1 className="mb-1.5 font-jp text-h1 font-black tracking-n1">{consult.title}</h1>
        <p className="mb-7.5 text-mute">{consult.lead}</p>
        <StepIndicator
          labels={consult.steps}
          step={form.step}
          className={steps}
          itemClassName={step}
        />
        <form noValidate onSubmit={form.submit}>
          <Pane form={form} />
        </form>
      </main>
      <footer className="px-gut pb-12 text-center text-11 text-mute">{consult.footer}</footer>
    </>
  );
}
