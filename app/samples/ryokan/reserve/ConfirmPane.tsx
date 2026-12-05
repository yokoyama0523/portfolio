import { jpDate } from "~/samples/shared/dates";
import { Summary } from "~/samples/shared/form/Summary";
import { reserve } from "../content/reserve";
import { yen } from "../content/rooms";
import { isoToDate } from "./availability";
import { fieldset, ghost, hint, legend, nav, primary } from "./ui";
import { STEP, type StayForm } from "./useStayForm";

const text = reserve.confirm;
const cell = "border-b border-line py-3";
const summary = {
  list: "grid grid-cols-sum border-t border-line",
  term: `${cell} text-11 tracking-20 text-fg-2`,
  detail: cell,
  edit: "ml-2.5 cursor-pointer border-b border-line px-1.5 py-px text-10.5 tracking-16 text-fg-2",
};
const { labels } = text;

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
    { label: labels.total, value: `${yen(form.total)}${text.totalNote}`, step: STEP.room },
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
      <fieldset className={fieldset}>
        <legend className={legend}>{text.legend}</legend>
        <Summary rows={rows} editLabel={text.edit} onEdit={form.go} classes={summary} />
        <p className={`${hint} mt-3`}>{text.hint}</p>
      </fieldset>
      <div className={nav}>
        <button type="button" className={ghost} onClick={() => form.go(STEP.guest)}>
          {reserve.back}
        </button>
        <button type="submit" className={primary}>
          {text.submit}
        </button>
      </div>
    </section>
  );
}
