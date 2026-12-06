import { Fragment } from "react";
import { TextButton } from "../components/TextButton";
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
    <dl className="grid grid-cols-sum border-t border-soft-line">
      {rows.map((row) => (
        <Fragment key={row.label}>
          <dt className="border-b border-soft-line py-3 text-11 tracking-16 text-mute">
            {row.label}
          </dt>
          <dd className="border-b border-soft-line py-3">
            {row.value}
            <TextButton
              type="button"
              className="ml-2.5 border-b border-soft-line text-10.5 tracking-14"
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

export function ConfirmPane({ form }: { form: ReserveForm }) {
  const { values } = form.fields;
  const or = (value: string) => value || reserve.empty;
  const menu = `${form.chosen.map((item) => item.name).join(text.separator)}　／　${text.about(form.totals.minutes)}　${reserve.menu.yen(form.totals.yen)}`;
  const rows = [
    { label: labels.menu, value: menu, step: STEP.menu },
    { label: labels.stylist, value: form.stylist, step: STEP.stylist },
    {
      label: labels.when,
      value: form.date ? `${jpDate(form.date)}　${form.time}${reserve.date.from}` : reserve.empty,
      step: STEP.date,
    },
    { label: labels.name, value: `${or(values.name)}（${or(values.kana)}）`, step: STEP.contact },
    { label: labels.tel, value: or(values.tel), step: STEP.contact },
    { label: labels.email, value: or(values.email), step: STEP.contact },
    {
      label: labels.visit,
      value: `${or(values.visit)}　／　${or(values.hair)}`,
      step: STEP.contact,
    },
    { label: labels.note, value: or(values.note), step: STEP.contact },
  ];
  return (
    <section>
      <ReserveFieldset legend={text.legend}>
        <SummaryList rows={rows} onEdit={form.go} />
        <p className="mt-3 mb-3 text-12 text-mute">{text.hint}</p>
      </ReserveFieldset>
      <StepNav
        back={{ label: reserve.back, onClick: () => form.go(STEP.contact) }}
        next={{ label: text.submit }}
        submit
      />
    </section>
  );
}
