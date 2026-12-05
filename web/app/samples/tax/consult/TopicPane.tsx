import { Choice } from "~/samples/shared/form/Choice";
import { consult } from "../content/consult";
import {
  control,
  fieldset,
  grid,
  hidden,
  hint,
  label,
  legend,
  nav,
  option,
  options,
  primary,
} from "./ui";
import { type ConsultForm, type Field, STEP } from "./useConsultForm";

export function TopicPane({ form }: { form: ConsultForm }) {
  return (
    <section>
      <fieldset className={fieldset}>
        <legend className={legend}>{consult.topic.legend}</legend>
        <div className={options}>
          {consult.topic.options.map((item) => (
            <Choice
              key={item.value}
              type="radio"
              name="topic"
              value={item.value}
              checked={form.values.topic === item.value}
              onChange={() => form.update("topic", item.value)}
              className={option}
              inputClassName={hidden}
            >
              <b className="block text-14 font-bold">{item.title}</b>
              <small className="text-12 text-mute">{item.note}</small>
            </Choice>
          ))}
        </div>
      </fieldset>
      <fieldset className={fieldset}>
        <legend className={legend}>{consult.company.legend}</legend>
        <p className={hint}>{consult.company.hint}</p>
        <div className={`${grid} grid-cols-three`}>
          {consult.company.fields.map((field) => (
            <div key={field.id}>
              <label className={label} htmlFor={field.id}>
                {field.label}
              </label>
              <select
                id={field.id}
                name={field.id}
                className={control}
                value={form.values[field.id as Field]}
                onChange={(event) => form.update(field.id as Field, event.target.value)}
              >
                {field.options.map((choice) => (
                  <option key={choice}>{choice}</option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </fieldset>
      <div className={nav}>
        <span />
        <button type="button" className={primary} onClick={() => form.go(STEP.schedule)}>
          {consult.company.next}
        </button>
      </div>
    </section>
  );
}
