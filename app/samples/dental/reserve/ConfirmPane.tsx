import { Fragment } from "react";
import { Sentences } from "../components/Sentences";
import { Button } from "../components/ui/button";
import { reserve } from "../content/reserve";
import { jpDate } from "../lib/dates";
import { ReserveFieldset } from "./ReserveFieldset";
import { StepNav } from "./StepNav";
import { type ReserveForm, STEP } from "./useReserveForm";

const text = reserve.confirm;
const { labels } = text;

type Row = { label: string; value: string; step: number };

function SummaryList({ rows, onEdit }: { rows: Row[]; onEdit: (step: number) => void }) {
  return (
    <dl className="grid grid-cols-sum items-center border-t border-t-line text-14 leading-note max-sm:grid-cols-1">
      {rows.map((row) => (
        <Fragment key={row.label}>
          <dt className="border-b border-b-line py-3.5 text-ink-2 max-sm:border-b-0 max-sm:pb-0">
            {row.label}
          </dt>
          <dd className="flex items-center justify-between gap-4 border-b border-b-line py-3.5 whitespace-pre-wrap">
            {row.value}
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-auto flex-none rounded-pill bg-paper px-3 py-0.5 font-got text-12 leading-relaxed font-normal text-ink shadow-none"
              aria-label={`${row.label}を${text.edit}`}
              onClick={() => onEdit(row.step)}
            >
              {text.edit}
            </Button>
          </dd>
        </Fragment>
      ))}
    </dl>
  );
}

export function ConfirmPane({ form }: { form: ReserveForm }) {
  const { values } = form.fields;
  const or = (value: string) => value || reserve.empty;
  const rows = [
    { label: labels.what, value: `${form.kind}　／　${form.menu}`, step: STEP.menu },
    {
      label: labels.when,
      value: form.date ? `${jpDate(form.date)}　${form.time}` : reserve.empty,
      step: STEP.date,
    },
    { label: labels.name, value: `${or(values.name)}（${or(values.kana)}）`, step: STEP.contact },
    { label: labels.tel, value: or(values.tel), step: STEP.contact },
    { label: labels.email, value: or(values.email), step: STEP.contact },
    { label: labels.birth, value: or(values.birth), step: STEP.contact },
    { label: labels.who, value: or(values.who), step: STEP.contact },
    { label: labels.note, value: or(values.note), step: STEP.contact },
  ];
  return (
    <section>
      <ReserveFieldset legend={text.legend}>
        <SummaryList rows={rows} onEdit={form.go} />
        <p className="text-13 leading-note text-ink-2">
          <Sentences text={text.hint} />
        </p>
      </ReserveFieldset>
      <StepNav
        back={{ label: reserve.back, onClick: () => form.go(STEP.contact) }}
        next={{ label: text.submit }}
        submit
      />
    </section>
  );
}
