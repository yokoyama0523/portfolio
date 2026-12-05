import { consult } from "../content/consult";
import type { RequiredField } from "./booking";
import {
  control,
  error,
  fieldset,
  ghostButton,
  grid,
  label,
  legend,
  nav,
  primary,
  required,
  wide,
} from "./ui";
import { type ConsultForm, STEP } from "./useConsultForm";

const text = consult.contact;

const requiredInputs: { id: RequiredField; type: string }[] = [
  { id: "name", type: "text" },
  { id: "tel", type: "tel" },
  { id: "email", type: "email" },
];

export function ContactPane({ form }: { form: ConsultForm }) {
  const next = () => {
    if (form.checkContact()) form.go(STEP.confirm);
  };
  return (
    <section>
      <fieldset className={fieldset}>
        <legend className={legend}>{text.legend}</legend>
        <div className={`${grid} grid-cols-two`}>
          <div>
            <label className={label} htmlFor="company">
              {text.company.label}
            </label>
            <input
              type="text"
              id="company"
              name="company"
              className={control}
              placeholder={text.company.placeholder}
              value={form.values.company}
              onChange={(event) => form.update("company", event.target.value)}
            />
          </div>
          {requiredInputs.map(({ id, type }) => {
            const bad = form.invalid.includes(id);
            return (
              <div key={id}>
                <label className={label} htmlFor={id}>
                  {text[id].label}
                  <em className={required}>{consult.required}</em>
                </label>
                <input
                  ref={(element) => {
                    form.fieldRefs.current[id] = element;
                  }}
                  type={type}
                  id={id}
                  name={id}
                  required
                  aria-invalid={bad}
                  aria-describedby={`${id}-error`}
                  className={`${control} peer bad:border-err`}
                  placeholder={text[id].placeholder}
                  value={form.values[id]}
                  onChange={(event) => form.update(id, event.target.value)}
                />
                <div className={error} id={`${id}-error`}>
                  {text[id].error}
                </div>
              </div>
            );
          })}
          <div className={wide}>
            <label className={label} htmlFor="note">
              {text.note.label}
            </label>
            <textarea
              id="note"
              name="note"
              className={`${control} min-h-25 resize-y`}
              placeholder={text.note.placeholder}
              value={form.values.note}
              onChange={(event) => form.update("note", event.target.value)}
            />
          </div>
        </div>
      </fieldset>
      <div className={nav}>
        <button type="button" className={ghostButton} onClick={() => form.go(STEP.schedule)}>
          {consult.back}
        </button>
        <button type="button" className={primary} onClick={next}>
          {text.next}
        </button>
      </div>
    </section>
  );
}
