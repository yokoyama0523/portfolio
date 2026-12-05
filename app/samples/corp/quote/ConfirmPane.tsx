import { Summary } from "~/samples/shared/form/Summary";
import { quote } from "../content/quote";
import { summaryRows } from "./summary";
import { fieldset, ghostButton, hint, legend, nav, plainButton, primary } from "./ui";
import { type QuoteForm, STEP } from "./useQuoteForm";

const cell = "border-b border-line px-4 py-3";
const summary = {
  root: "border border-ink bg-white",
  list: "grid grid-cols-sum",
  term: `${cell} text-11 tracking-14 text-mute`,
  detail: `${cell} whitespace-pre-line`,
  edit: `${plainButton} ml-2.5 border-b border-line text-11 text-mute`,
};

export function ConfirmPane({ form }: { form: QuoteForm }) {
  const mode = quote.modes[form.mode];
  return (
    <section>
      <fieldset className={fieldset}>
        <legend className={legend}>{quote.confirm.legend}</legend>
        <Summary
          rows={summaryRows(form)}
          editLabel={quote.confirm.edit}
          onEdit={form.go}
          classes={summary}
        />
        <p className={`${hint} mt-3`}>{mode.confirmNote}</p>
      </fieldset>
      <div className={nav}>
        <button type="button" className={ghostButton} onClick={() => form.go(STEP.contact)}>
          {quote.back}
        </button>
        <button type="submit" className={primary}>
          {mode.submit}
        </button>
      </div>
    </section>
  );
}
