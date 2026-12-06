import { Fragment } from "react";
import { TextButton } from "../components/TextButton";
import { openhouse } from "../content/openhouse";
import { OpenhouseFieldset } from "./OpenhouseFieldset";
import { StepNav } from "./StepNav";
import { type OpenhouseForm, STEP } from "./useOpenhouseForm";

const text = openhouse.confirm;
const { labels } = text;

type Row = { label: string; value: string; step: number };

function SummaryList({ rows, onEdit }: { rows: Row[]; onEdit: (step: number) => void }) {
  return (
    <dl className="grid grid-cols-sum border-t border-line">
      {rows.map((row) => (
        <Fragment key={row.label}>
          <dt className="border-b border-line py-3 text-11 tracking-16 text-mute">{row.label}</dt>
          <dd className="border-b border-line py-3">
            {row.value}
            <TextButton
              type="button"
              className="ml-2.5 border-b border-line text-10.5 tracking-14"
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

export function ConfirmPane({ form }: { form: OpenhouseForm }) {
  const { values } = form.fields;
  const or = (value: string) => value || openhouse.empty;
  const rows = [
    { label: labels.slot, value: form.slot, step: STEP.schedule },
    {
      label: labels.people,
      value: `${text.adults} ${form.adults}　${text.kids} ${form.kids}`,
      step: STEP.family,
    },
    { label: labels.stage, value: form.stage, step: STEP.family },
    { label: labels.interests, value: or(form.interests.join(text.separator)), step: STEP.family },
    { label: labels.access, value: form.access, step: STEP.family },
    { label: labels.name, value: `${or(values.name)}（${or(values.kana)}）`, step: STEP.contact },
    { label: labels.contact, value: `${or(values.tel)}　${or(values.email)}`, step: STEP.contact },
    { label: labels.area, value: or(values.area), step: STEP.contact },
    { label: labels.note, value: or(values.note), step: STEP.contact },
  ];
  return (
    <section>
      <OpenhouseFieldset legend={text.legend}>
        <SummaryList rows={rows} onEdit={form.go} />
        <p className="mt-3 mb-3 text-12 text-mute">{text.hint}</p>
      </OpenhouseFieldset>
      <StepNav
        back={{ label: openhouse.back, onClick: () => form.go(STEP.contact) }}
        next={{ label: text.submit }}
        submit
      />
    </section>
  );
}
