import { StepIndicator } from "~/samples/shared/form/StepIndicator";
import { sampleMeta } from "~/samples/shared/meta";
import { quote } from "../content/quote";
import { ConfirmPane } from "../quote/ConfirmPane";
import { ContactPane } from "../quote/ContactPane";
import { DonePane } from "../quote/DonePane";
import { Header } from "../quote/Header";
import { ModeTabs } from "../quote/ModeTabs";
import { QuoteFields } from "../quote/QuoteFields";
import { nav, primary, step, steps } from "../quote/ui";
import { STEP, useQuoteForm } from "../quote/useQuoteForm";
import { VisitFields } from "../quote/VisitFields";

export const meta = () => sampleMeta("corp", quote.meta);

export const handle = { root: "tnum text-13.5 leading-body tracking-3" };

export default function CorpQuote() {
  const form = useQuoteForm();
  const mode = quote.modes[form.mode];
  return (
    <>
      <Header />
      <main className="mx-auto max-w-main px-gut-sm pt-11 pb-30">
        <h1 className="mb-1.5 font-min text-h1 font-semibold tracking-6">{mode.title}</h1>
        <p className="mb-6 text-mute">{mode.lead}</p>
        <ModeTabs mode={form.mode} onChange={form.setMode} />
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
