import { Fragment } from "react";
import { Button } from "../components/ui/button";
import { quote } from "../content/quote";
import { QuoteFieldset } from "./QuoteFieldset";
import { StepNav } from "./StepNav";
import { type SummaryRow, summaryRows } from "./summary";
import { type QuoteForm, STEP } from "./useQuoteForm";

const text = quote.confirm;

function SummaryList({ rows, onEdit }: { rows: SummaryRow[]; onEdit: (step: number) => void }) {
  return (
    <dl className="grid grid-cols-sum border border-ink bg-white">
      {rows.map(({ label, value, step }) => (
        <Fragment key={label}>
          <dt className="border-b border-line px-4 py-3 text-11 tracking-14 text-mute">{label}</dt>
          <dd className="border-b border-line px-4 py-3 whitespace-pre-line">
            {value}
            <Button
              type="button"
              variant="ghost"
              className="ml-2.5 h-auto rounded-none border-b border-line px-1.5 py-px text-11 font-normal text-mute hover:bg-transparent hover:text-ink"
              aria-label={text.editLabel(label)}
              onClick={() => onEdit(step)}
            >
              {text.edit}
            </Button>
          </dd>
        </Fragment>
      ))}
    </dl>
  );
}

export function ConfirmPane({ form }: { form: QuoteForm }) {
  const mode = quote.modes[form.mode];
  return (
    <section>
      <QuoteFieldset legend={text.legend}>
        <SummaryList rows={summaryRows(form)} onEdit={form.go} />
        <p className="mt-3 mb-3 text-12 text-mute">{mode.confirmNote}</p>
      </QuoteFieldset>
      <StepNav
        back={{ label: quote.back, onClick: () => form.go(STEP.contact) }}
        next={{ label: mode.submit }}
        submit
      />
    </section>
  );
}
