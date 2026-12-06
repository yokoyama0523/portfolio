import { StepIndicator } from "../components/form/StepIndicator";
import { type Mode, quote } from "../content/quote";
import { ConfirmPane } from "./ConfirmPane";
import { ContactPane } from "./ContactPane";
import { ContentPane } from "./ContentPane";
import { DonePane } from "./DonePane";
import { Header } from "./Header";
import { ModeTabs } from "./ModeTabs";
import { STEP, useQuoteForm } from "./useQuoteForm";

const panes = {
  [STEP.content]: ContentPane,
  [STEP.contact]: ContactPane,
  [STEP.confirm]: ConfirmPane,
  [STEP.done]: DonePane,
};

export function QuotePage({ mode }: { mode: Mode }) {
  const form = useQuoteForm(mode);
  const Pane = panes[form.step as keyof typeof panes];
  const text = quote.modes[mode];
  return (
    <>
      <Header />
      <main className="mx-auto max-w-main px-gut-sm pt-11 pb-30">
        <h1 className="mb-1.5 font-min text-h1 font-semibold tracking-6">{text.title}</h1>
        <p className="mb-6 text-mute">{text.lead}</p>
        {form.step === STEP.content && <ModeTabs mode={mode} />}
        <StepIndicator labels={quote.steps} step={form.step} format={quote.stepLabel} />
        <form noValidate onSubmit={form.submit}>
          <Pane form={form} />
        </form>
      </main>
      <footer className="px-gut-sm pb-12 text-center text-11 text-mute">{quote.footer}</footer>
    </>
  );
}
