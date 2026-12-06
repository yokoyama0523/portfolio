import { StepIndicator } from "../components/form/StepIndicator";
import { type Mode, quote } from "../content/quote";
import { ConfirmPane } from "./ConfirmPane";
import { ContactPane } from "./ContactPane";
import { DonePane } from "./DonePane";
import { Header } from "./Header";
import { ModeTabs } from "./ModeTabs";
import { QuoteFields } from "./QuoteFields";
import { nav, primary, step, steps } from "./ui";
import { STEP, useQuoteForm } from "./useQuoteForm";
import { VisitFields } from "./VisitFields";

export function QuotePage({ mode }: { mode: Mode }) {
  const form = useQuoteForm(mode);
  const text = quote.modes[mode];
  return (
    <>
      <Header />
      <main className="mx-auto max-w-main px-gut-sm pt-11 pb-30">
        <h1 className="mb-1.5 font-min text-h1 font-semibold tracking-6">{text.title}</h1>
        <p className="mb-6 text-mute">{text.lead}</p>
        <ModeTabs mode={mode} />
        <StepIndicator
          labels={quote.steps}
          step={form.step}
          className={steps}
          itemClassName={step}
        />
        <form noValidate onSubmit={form.submit}>
          {form.step === STEP.content && (
            <section>
              {form.mode === "quote" ? <QuoteFields form={form} /> : <VisitFields form={form} />}
              <div className={nav}>
                <span />
                <button type="button" className={primary} onClick={form.leaveContent}>
                  {quote.next.content}
                </button>
              </div>
            </section>
          )}
          {form.step === STEP.contact && <ContactPane form={form} />}
          {form.step === STEP.confirm && <ConfirmPane form={form} />}
          {form.step === STEP.done && <DonePane form={form} />}
        </form>
      </main>
      <footer className="px-gut-sm pb-12 text-center text-11 text-mute">{quote.footer}</footer>
    </>
  );
}
