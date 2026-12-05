import { Summary } from "~/samples/shared/form/Summary";
import { openhouse } from "../content/openhouse";
import { fieldset, ghost, hint, legend, nav, primary } from "./ui";
import { type OpenhouseForm, STEP } from "./useOpenhouseForm";

const text = openhouse.confirm;
const cell = "border-b border-line py-3";
const summary = {
  list: "grid grid-cols-sum border-t border-line",
  term: `${cell} text-11 tracking-16 text-mute`,
  detail: cell,
  edit: "ml-2.5 cursor-pointer border-b border-line px-1.5 py-px text-10.5 tracking-14 text-mute",
};
const { labels } = text;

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
      <fieldset className={fieldset}>
        <legend className={legend}>{text.legend}</legend>
        <Summary rows={rows} editLabel={text.edit} onEdit={form.go} classes={summary} />
        <p className={`${hint} mt-3`}>{text.hint}</p>
      </fieldset>
      <div className={nav}>
        <button type="button" className={ghost} onClick={() => form.go(STEP.contact)}>
          {openhouse.back}
        </button>
        <button type="submit" className={primary}>
          {text.submit}
        </button>
      </div>
    </section>
  );
}
