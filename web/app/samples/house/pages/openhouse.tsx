import { StepIndicator } from "~/samples/shared/form/StepIndicator";
import { sampleMeta } from "~/samples/shared/meta";
import { openhouse } from "../content/openhouse";
import { ConfirmPane } from "../openhouse/ConfirmPane";
import { ContactPane } from "../openhouse/ContactPane";
import { DonePane } from "../openhouse/DonePane";
import { EventCard } from "../openhouse/EventCard";
import { FamilyPane } from "../openhouse/FamilyPane";
import { Header } from "../openhouse/Header";
import { SchedulePane } from "../openhouse/SchedulePane";
import { step, steps } from "../openhouse/ui";
import { STEP, useOpenhouseForm } from "../openhouse/useOpenhouseForm";

export const meta = () => sampleMeta("house", openhouse.meta);

export const handle = { root: "text-13.5 leading-loose font-light" };

const panes = {
  [STEP.schedule]: SchedulePane,
  [STEP.family]: FamilyPane,
  [STEP.contact]: ContactPane,
  [STEP.confirm]: ConfirmPane,
  [STEP.done]: DonePane,
};

export default function HouseOpenhouse() {
  const form = useOpenhouseForm();
  const Pane = panes[form.step as keyof typeof panes];
  return (
    <>
      <Header />
      <main className="mx-auto max-w-form px-gut pt-11 pb-30">
        <h1 className="mb-1.5 font-min text-h1 font-normal tracking-8">{openhouse.title}</h1>
        <p className="mb-7.5 text-mute">{openhouse.lead}</p>
        <EventCard />
        <StepIndicator
          labels={openhouse.steps}
          step={form.step}
          className={steps}
          itemClassName={step}
        />
        <form noValidate onSubmit={form.submit}>
          <Pane form={form} />
        </form>
      </main>
      <footer className="px-gut pb-12 text-center text-11 text-mute">{openhouse.footer}</footer>
    </>
  );
}
