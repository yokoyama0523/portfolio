import { jpDate } from "~/samples/shared/dates";
import { Summary } from "~/samples/shared/form/Summary";
import { reserve } from "../content/reserve";
import { fieldset, ghost, hint, legend, nav, primary, uaButton } from "./ui";
import { type ReserveForm, STEP } from "./useReserveForm";

const text = reserve.confirm;
const cell = "border-b border-soft-line py-3";
const summary = {
  list: "grid grid-cols-sum border-t border-soft-line",
  term: `${cell} text-11 tracking-16 text-mute`,
  detail: cell,
  edit: `${uaButton} ml-2.5 border-b border-soft-line text-10.5 tracking-14 text-mute`,
};
const { labels } = text;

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
      <fieldset className={fieldset}>
        <legend className={legend}>{text.legend}</legend>
        <Summary rows={rows} editLabel={text.edit} onEdit={form.go} classes={summary} />
        <p className={`${hint} mt-3`}>{text.hint}</p>
      </fieldset>
      <div className={nav}>
        <button type="button" className={ghost} onClick={() => form.go(STEP.contact)}>
          {reserve.back}
        </button>
        <button type="submit" className={primary}>
          {text.submit}
        </button>
      </div>
    </section>
  );
}
