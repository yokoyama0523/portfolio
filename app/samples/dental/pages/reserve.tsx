import { StepIndicator, type StepState } from "~/samples/shared/form/StepIndicator";
import { Lines } from "~/samples/shared/Lines";
import { sampleMeta } from "~/samples/shared/meta";
import { Logo } from "../components/Logo";
import { h1, prose, telNote, telNumber } from "../components/ui";
import { clinic } from "../content/clinic";
import { reserve } from "../content/reserve";
import { ConfirmPane } from "../reserve/ConfirmPane";
import { ContactPane } from "../reserve/ContactPane";
import { DatePane } from "../reserve/DatePane";
import { DonePane } from "../reserve/DonePane";
import { MenuPane } from "../reserve/MenuPane";
import { STEP, useReserveForm } from "../reserve/useReserveForm";

export const meta = () => sampleMeta("dental", reserve.meta);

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
          <small className={`${telNote} max-sm:hidden`}>{reserve.telLabel}</small>
          <a className={`${telNumber} text-20 max-sm:text-16`} href={clinic.telHref}>
            {clinic.tel}
          </a>
        </p>
      </header>
      <main className="mx-auto max-w-reserve px-gutter pt-16 pb-28 max-sm:pt-10">
        <h1 className={`${h1} mb-3.5`}>{reserve.title}</h1>
        <p className={prose}>
          <Lines lines={reserve.lead} />
        </p>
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
