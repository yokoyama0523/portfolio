import { StepIndicator, type StepState } from "../components/form/StepIndicator";
import { Heading } from "../components/Heading";
import { Lines } from "../components/Lines";
import { Logo } from "../components/Logo";
import { Prose } from "../components/Prose";
import { TelLink } from "../components/TelLink";
import { reserve } from "../content/reserve";
import { pageMeta } from "../lib/meta";
import { ConfirmPane } from "../reserve/ConfirmPane";
import { ContactPane } from "../reserve/ContactPane";
import { DatePane } from "../reserve/DatePane";
import { DonePane } from "../reserve/DonePane";
import { MenuPane } from "../reserve/MenuPane";
import { STEP, useReserveForm } from "../reserve/useReserveForm";

export const meta = () => pageMeta(reserve.meta);

const panes = {
  [STEP.menu]: MenuPane,
  [STEP.date]: DatePane,
  [STEP.contact]: ContactPane,
  [STEP.confirm]: ConfirmPane,
  [STEP.done]: DonePane,
};

const stepItem = (state: StepState) =>
  `border-t-3 pt-3 ${
    state === "on"
      ? "border-t-ink font-bold text-ink"
      : state === "past"
        ? "border-t-sky"
        : "border-t-line"
  }`;

export default function DentalReserve() {
  const form = useReserveForm();
  const Pane = panes[form.step as keyof typeof panes];
  return (
    <>
      <header className="flex items-center justify-between gap-4 border-b border-b-line px-gutter py-4.5">
        <Logo />
        <p className="text-right">
          <TelLink
            label={reserve.telLabel}
            labelClassName="max-sm:hidden"
            className="text-20 max-sm:text-16"
          />
        </p>
      </header>
      <main className="mx-auto max-w-reserve px-gutter pt-16 pb-28 max-sm:pt-10">
        <Heading as="h1" size="h1" className="mb-3.5">
          {reserve.title}
        </Heading>
        <Prose>
          <Lines lines={reserve.lead} />
        </Prose>
        <StepIndicator
          labels={reserve.steps}
          step={form.step}
          className="mt-10 mb-12 grid grid-cols-4 gap-2 text-13 leading-relaxed text-ink-2 max-sm:mt-7 max-sm:mb-9 max-sm:text-11"
          itemClassName={stepItem}
        />
        <form noValidate onSubmit={form.submit}>
          <Pane form={form} />
        </form>
      </main>
    </>
  );
}
