import { Fragment } from "react";
import { TextButton } from "../components/TextButton";
import { reserve } from "../content/reserve";
import { yen } from "../content/rooms";
import { jpDate } from "../lib/dates";
import { isoToDate } from "./availability";
import { ReserveFieldset } from "./ReserveFieldset";
import { StepNav } from "./StepNav";
import { STEP, type StayForm } from "./useStayForm";

const text = reserve.confirm;
const { labels } = text;

type Row = { label: string; value: string; step?: number };

function SummaryList({ rows, onEdit }: { rows: Row[]; onEdit: (step: number) => void }) {
  return (
    <dl className="grid grid-cols-sum border-t border-line">
      {rows.map(({ label, value, step }) => (
        <Fragment key={label}>
          <dt className="border-b border-line py-3 text-11 tracking-20 text-fg-2">{label}</dt>
          <dd className="border-b border-line py-3">
            {value}
            {step !== undefined && (
              <TextButton
                type="button"
                className="ml-2.5 border-b border-line text-10.5 tracking-16"
                aria-label={text.editLabel(label)}
                onClick={() => onEdit(step)}
              >
                {text.edit}
              </TextButton>
            )}
          </dd>
        </Fragment>
      ))}
    </dl>
  );
}

export function ConfirmPane({ form }: { form: StayForm }) {
  const { values } = form.fields;
  const or = (value: string) => value || reserve.empty;
  const rows = [
    {
      label: labels.stay,
      value: text.stay(jpDate(isoToDate(form.date)), form.nights, form.adults, Number(form.kids)),
      step: STEP.stay,
    },
    { label: labels.room, value: form.room?.name ?? reserve.empty, step: STEP.room },
    { label: labels.extras, value: `${form.dinner}　／　${form.pickup}`, step: STEP.room },
    { label: labels.total, value: `${yen(form.total)}${text.totalNote}` },
    { label: labels.name, value: `${or(values.name)}（${or(values.kana)}）`, step: STEP.guest },
    { label: labels.contact, value: `${or(values.tel)}　${or(values.email)}`, step: STEP.guest },
    {
      label: labels.arrive,
      value: `${or(values.arrive)}　／　${or(values.pref)}`,
      step: STEP.guest,
    },
    { label: labels.note, value: or(values.note), step: STEP.guest },
  ];
  return (
    <section>
      <ReserveFieldset legend={text.legend}>
        <SummaryList rows={rows} onEdit={form.go} />
        <p className="mt-3 mb-3 text-12 text-fg-2">{text.hint}</p>
      </ReserveFieldset>
      <StepNav
        back={{ label: reserve.back, onClick: () => form.go(STEP.guest) }}
        next={{ label: text.submit }}
        submit
      />
    </section>
  );
}
