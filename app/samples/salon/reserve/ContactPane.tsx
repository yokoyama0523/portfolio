import { SelectField } from "~/samples/shared/form/SelectField";
import { TextField } from "~/samples/shared/form/TextField";
import { reserve } from "../content/reserve";
import {
  field,
  fieldset,
  ghost,
  grid,
  label,
  legend,
  nav,
  primary,
  selectField,
  textarea,
  wide,
} from "./ui";
import { type ReserveForm, STEP } from "./useReserveForm";

const text = reserve.contact;

const inputs = [
  { id: "name", type: "text", required: true },
  { id: "kana", type: "text", required: true },
  { id: "tel", type: "tel", required: true },
  { id: "email", type: "email", required: false },
] as const;

export function ContactPane({ form }: { form: ReserveForm }) {
  const { fields } = form;
  return (
    <section>
      <fieldset className={fieldset}>
        <legend className={legend}>{text.legend}</legend>
        <div className={grid}>
          {inputs.map(({ id, type, required }) => (
            <TextField
              key={id}
              id={id}
              type={type}
              {...text[id]}
              required={required ? reserve.required : undefined}
              invalid={fields.isInvalid(id)}
              inputRef={fields.register(id)}
              value={fields.values[id]}
              onChange={(value) => fields.update(id, value)}
              classes={field}
            />
          ))}
          <SelectField
            id="visit"
            {...text.visit}
            value={fields.values.visit}
            onChange={(value) => fields.update("visit", value)}
            classes={selectField}
          />
          <SelectField
            id="hair"
            {...text.hair}
            value={fields.values.hair}
            onChange={(value) => fields.update("hair", value)}
            classes={selectField}
          />
          <div className={wide}>
            <label className={label} htmlFor="note">
              {text.note.label}
            </label>
            <textarea
              id="note"
              className={textarea}
              name="note"
              placeholder={text.note.placeholder}
              value={fields.values.note}
              onChange={(event) => fields.update("note", event.target.value)}
            />
          </div>
        </div>
      </fieldset>
      <div className={nav}>
        <button type="button" className={ghost} onClick={() => form.go(STEP.date)}>
          {reserve.back}
        </button>
        <button type="button" className={primary} onClick={form.leaveContact}>
          {text.next}
        </button>
      </div>
    </section>
  );
}
