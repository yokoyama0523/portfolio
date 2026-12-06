import { Fragment } from "react";
import { TextButton } from "../components/TextButton";
import { consult } from "../content/consult";
import { jpDate } from "../lib/dates";
import { ConsultFieldset } from "./ConsultFieldset";
import { StepNav } from "./StepNav";
import { type ConsultForm, STEP } from "./useConsultForm";

const text = consult.confirm;
const { labels } = text;

type Row = { label: string; value: string; step: number };

function SummaryList({ rows, onEdit }: { rows: Row[]; onEdit: (step: number) => void }) {
  return (
    <dl className="grid grid-cols-sum border border-ink bg-white">
      {rows.map((row) => (
        <Fragment key={row.label}>
          <dt className="border-b border-line px-4 py-3 text-12 text-mute">{row.label}</dt>
          <dd className="border-b border-line px-4 py-3">
            {row.value}
            <TextButton
              type="button"
              className="ml-2.5 border-b border-line text-11"
              aria-label={text.editLabel(row.label)}
              onClick={() => onEdit(row.step)}
            >
              {text.edit}
            </TextButton>
          </dd>
        </Fragment>
      ))}
    </dl>
  );
}

export function ConfirmPane({ form }: { form: ConsultForm }) {
  const { values, date, time } = form;
  const or = (value: string) => value || text.empty;
  const rows = [
    { label: labels.topic, value: values.topic, step: STEP.topic },
    {
      label: labels.company,
      value: `${text.sales} ${or(values.sales)}　／　${or(values.biz)}　／　${or(values.staff)}`,
      step: STEP.topic,
    },
    { label: labels.how, value: values.how, step: STEP.schedule },
    {
      label: labels.when,
      value: date ? `${jpDate(date)}　${time}${consult.schedule.from}${text.duration}` : text.empty,
      step: STEP.schedule,
    },
    { label: labels.companyName, value: or(values.company), step: STEP.contact },
    { label: labels.name, value: or(values.name), step: STEP.contact },
    { label: labels.contact, value: `${or(values.tel)}　${or(values.email)}`, step: STEP.contact },
    { label: labels.note, value: or(values.note), step: STEP.contact },
  ];
  return (
    <section>
      <ConsultFieldset legend={text.legend}>
        <SummaryList rows={rows} onEdit={form.go} />
        <p className="mt-3 mb-3 text-12.5 text-mute">
          {text.hint}
          <span className="font-bold text-blue">{text.promise}</span>
        </p>
      </ConsultFieldset>
      <StepNav
        back={{ label: consult.back, onClick: () => form.go(STEP.contact) }}
        next={{ label: text.submit }}
        submit
      />
    </section>
  );
}
