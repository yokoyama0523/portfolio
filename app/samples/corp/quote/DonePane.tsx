import type { ReactNode } from "react";
import { Link } from "react-router";
import { company } from "../content/company";
import { quote } from "../content/quote";
import { QuoteButton } from "./QuoteButton";
import type { QuoteForm } from "./useQuoteForm";

const text = quote.done;

function BoxTitle({ children }: { children: ReactNode }) {
  return <b className="mb-1.5 block font-min text-15">{children}</b>;
}

export function DonePane({ form }: { form: QuoteForm }) {
  const summary =
    form.mode === "quote"
      ? `${text.files(form.drawings.length)}　／　${text.duePrefix} ${form.due}`
      : `${form.slot}　／　${form.people}`;
  return (
    <section className="py-7.5 text-center">
      <h2 className="font-min text-24 font-semibold">{quote.modes[form.mode].doneTitle}</h2>
      <div className="mt-4 mb-1 font-min text-30 tracking-6">
        <small className="block font-got text-11 font-normal tracking-16 text-mute">
          {text.number}
        </small>
        <span>{form.receipt}</span>
      </div>
      <p className="my-p text-mute">{summary}</p>
      <div className="mx-auto mt-6.5 max-w-box border border-ink bg-white px-5.5 py-4.5 text-left text-12.5">
        {form.mode === "quote" ? (
          <>
            <BoxTitle>{text.quote.title}</BoxTitle>
            <ol className="list-decimal pl-list">
              {text.quote.steps.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </>
        ) : (
          <>
            <BoxTitle>{text.visit.title}</BoxTitle>
            {text.visit.text}
          </>
        )}
      </div>
      <p className="mt-7 mb-p">
        <QuoteButton asChild tone="ghost">
          <Link to={company.paths.home}>{text.back}</Link>
        </QuoteButton>
      </p>
    </section>
  );
}
