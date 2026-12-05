import { Choice } from "~/samples/shared/form/Choice";
import { btn } from "../components/ui";
import { reserve } from "../content/reserve";
import { fieldset, hint, legend, nav, navButton } from "./ui";
import { type ReserveForm, STEP } from "./useReserveForm";

const choices = "grid grid-cols-2 gap-3 max-sm:grid-cols-1";
const choice =
  "relative block cursor-pointer rounded-box border border-line bg-paper py-4 pr-4.5 pl-12.5 transition-choice hover:border-sky has-checked:border-ink has-checked:bg-mist has-checked:shadow-picked";
const radio = "absolute top-5 left-4.5 m-0 size-4.5 accent-ink";
const title = "block text-15 leading-relaxed font-medium";
const note = "block text-12 leading-cozy text-ink-2";

type Option = { value: string; title: string; note: string };

function Options({
  name,
  options,
  value,
  onChange,
}: {
  name: string;
  options: readonly Option[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className={choices}>
      {options.map((option) => (
        <Choice
          key={option.value}
          type="radio"
          name={name}
          value={option.value}
          checked={value === option.value}
          onChange={() => onChange(option.value)}
          className={choice}
          inputClassName={radio}
        >
          <b className={title}>{option.title}</b>
          <small className={note}>{option.note}</small>
        </Choice>
      ))}
    </div>
  );
}

export function MenuPane({ form }: { form: ReserveForm }) {
  const menus = reserve.menu.options.map((option) => ({ ...option, title: option.value }));
  return (
    <section>
      <fieldset className={fieldset}>
        <legend className={legend}>{reserve.kind.legend}</legend>
        <Options
          name="kind"
          options={reserve.kind.options}
          value={form.kind}
          onChange={form.setKind}
        />
      </fieldset>
      <fieldset className={fieldset}>
        <legend className={legend}>{reserve.menu.legend}</legend>
        <p className={hint}>{reserve.menu.hint}</p>
        <Options name="menu" options={menus} value={form.menu} onChange={form.setMenu} />
      </fieldset>
      <div className={nav}>
        <span />
        <button
          type="button"
          className={`${btn()} ${navButton}`}
          onClick={() => form.go(STEP.date)}
        >
          {reserve.menu.next}
        </button>
      </div>
    </section>
  );
}
