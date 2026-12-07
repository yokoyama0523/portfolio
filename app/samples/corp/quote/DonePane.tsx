import type { ReactNode } from "react";
import { Link } from "react-router";
import { paths } from "../content/paths";
import { quote } from "../content/quote";
import { dayAt } from "../lib/dates";
import { QuoteButton } from "./QuoteButton";
import type { QuoteForm } from "./useQuoteForm";

const text = quote.done;

function BoxTitle({ children }: { children: ReactNode }) {
  return <b className="mb-1.5 block font-min text-15">{children}</b>;
}

export function DonePane({ form }: { form: QuoteForm }) {
  const summary =
    form.mode === "quote"
      ? [text.files(form.drawings.length), `${text.duePrefix} ${form.due}`]
      : form.booked
        ? [dayAt(form.booked.date, form.booked.time), form.booked.people]
        : [];
  const kind = form.mode === "quote" ? "quotes" : "visits";
  return (
    <section className="py-7.5 text-center">
      <h2
        ref={(node) => node?.focus({ preventScroll: true })}
        tabIndex={-1}
        className="font-min text-24 font-semibold outline-none"
      >
        {quote.modes[form.mode].doneTitle}
      </h2>
      <div className="mt-4 mb-1 font-min text-30 tracking-6">
        <small className="block font-got text-11 font-normal tracking-16 text-mute">
          {text.number}
        </small>
        <span>{form.receipt}</span>
      </div>
      <p className="my-p text-mute">{summary.filter(Boolean).join(text.separator)}</p>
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
      <div className="mx-auto mt-4 max-w-box border border-line bg-steel px-5.5 py-4 text-left text-12.5">
        <p>{text.demo.text}</p>
        <Link
          to={paths.admin(kind, form.receipt)}
          className="mt-1.5 inline-block text-blue underline underline-offset-4"
        >
          {text.demo.action}
        </Link>
      </div>
      <p className="mt-7 mb-p">
        <QuoteButton asChild tone="ghost">
          <Link to={paths.home}>{text.back}</Link>
        </QuoteButton>
      </p>
    </section>
  );
}
