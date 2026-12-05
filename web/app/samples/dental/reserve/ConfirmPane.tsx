import { jpDate } from "~/samples/shared/dates";
import { Summary } from "~/samples/shared/form/Summary";
import { Sentences } from "../components/Sentences";
import { btn } from "../components/ui";
import { reserve } from "../content/reserve";
import { fieldset, hintText, legend, nav, navButton } from "./ui";
import { type ReserveForm, STEP } from "./useReserveForm";

const text = reserve.confirm;
const { labels } = text;

const summary = {
  list: "grid grid-cols-sum items-center border-t border-t-line text-14 leading-note max-sm:grid-cols-1",
  term: "border-b border-b-line py-3.5 text-ink-2 max-sm:border-b-0 max-sm:pb-0",
  detail:
    "flex items-center justify-between gap-4 border-b border-b-line py-3.5 whitespace-pre-wrap",
  edit: "flex-none cursor-pointer rounded-pill border border-line bg-paper px-3 py-0.5 font-got text-12 leading-relaxed font-normal tracking-normal text-ink",
};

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
      <fieldset className={fieldset}>
        <legend className={legend}>{text.legend}</legend>
        <Summary rows={rows} editLabel={text.edit} onEdit={form.go} classes={summary} />
        <p className={`${hintText} mt-4.5`}>
          <Sentences text={text.hint} />
        </p>
      </fieldset>
      <div className={nav}>
        <button
          type="button"
          className={`${btn({ line: true })} ${navButton}`}
          onClick={() => form.go(STEP.contact)}
        >
          {reserve.back}
        </button>
        <button type="submit" className={`${btn()} ${navButton}`}>
          {text.submit}
        </button>
      </div>
    </section>
  );
}
