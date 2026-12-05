import { SelectField } from "~/samples/shared/form/SelectField";
import { TextField } from "~/samples/shared/form/TextField";
import { btn } from "../components/ui";
import { reserve } from "../content/reserve";
import { BirthField } from "./BirthField";
import {
  field,
  fieldset,
  form as grid,
  label,
  legend,
  nav,
  navButton,
  select,
  textarea,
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
          <BirthField
            id="birth"
            {...text.birth}
            required={reserve.required}
            invalid={fields.isInvalid("birth")}
            inputRef={fields.register("birth")}
            value={fields.values.birth}
            onChange={(value) => fields.update("birth", value)}
          />
          <SelectField
            id="who"
            {...text.who}
            value={fields.values.who}
            onChange={(value) => fields.update("who", value)}
            classes={{ label, select }}
          />
          <div className="col-span-full">
            <label className={label} htmlFor="note">
              {text.note.label}
            </label>
            <textarea
              id="note"
              name="note"
              className={textarea}
              placeholder={text.note.placeholder}
              value={fields.values.note}
              onChange={(event) => fields.update("note", event.target.value)}
            />
          </div>
        </div>
      </fieldset>
      <div className={nav}>
        <button
          type="button"
          className={`${btn({ line: true })} ${navButton}`}
          onClick={() => form.go(STEP.date)}
        >
          {reserve.back}
        </button>
        <button type="button" className={`${btn()} ${navButton}`} onClick={form.leaveContact}>
          {text.next}
        </button>
      </div>
    </section>
  );
}
