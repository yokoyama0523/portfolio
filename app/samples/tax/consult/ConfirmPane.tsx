import { jpDate } from "~/samples/shared/dates";
import { Summary } from "~/samples/shared/form/Summary";
import { consult } from "../content/consult";
import { fieldset, ghostButton, hint, legend, nav, plainButton, primary } from "./ui";
import { type ConsultForm, STEP } from "./useConsultForm";

const text = consult.confirm;
const { labels } = text;

const cell = "border-b border-line px-4 py-3";
const summary = {
  root: "border border-ink bg-white",
  list: "grid grid-cols-sum",
  term: `${cell} text-12 text-mute`,
  detail: cell,
  edit: `${plainButton} ml-2.5 border-b border-line text-11 text-mute`,
};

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
      <fieldset className={fieldset}>
        <legend className={legend}>{text.legend}</legend>
        <Summary rows={rows} editLabel={text.edit} onEdit={form.go} classes={summary} />
        <p className={`${hint} mt-3`}>
          {text.hint}
          <span className="font-bold text-blue">{text.promise}</span>
        </p>
      </fieldset>
      <div className={nav}>
        <button type="button" className={ghostButton} onClick={() => form.go(STEP.contact)}>
          {consult.back}
        </button>
        <button type="submit" className={primary}>
          {text.submit}
        </button>
      </div>
    </section>
  );
}
