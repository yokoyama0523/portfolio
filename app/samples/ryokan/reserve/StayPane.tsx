import { SelectField } from "~/samples/shared/form/SelectField";
import { reserve } from "../content/reserve";
import {
  control,
  fieldset,
  grid,
  hint,
  label,
  legend,
  nav,
  primary,
  required,
  selectField,
} from "./ui";
import type { StayForm } from "./useStayForm";

const text = reserve.stay;

export function StayPane({ form }: { form: StayForm }) {
  return (
    <section>
      <fieldset className={fieldset}>
        <legend className={legend}>{text.legend}</legend>
        <div className={`${grid} grid-cols-four max-md:grid-cols-two`}>
          <div>
            <label className={label} htmlFor="date">
              {text.date}
              <em className={required}>{reserve.required}</em>
            </label>
            <input
              type="date"
              id="date"
              name="date"
              required
              min={form.minDate || undefined}
              aria-invalid={form.dateInvalid}
              className={`${control} bad:border-shu datetime:py-px`}
              value={form.date}
              onChange={(event) => form.changeDate(event.target.value)}
            />
          </div>
          <div>
            <label className={label} htmlFor="nights">
              {text.nights.label}
            </label>
            <select
              id="nights"
              name="nights"
              className={control}
              value={form.nights}
              onChange={(event) => form.setNights(event.target.value)}
            >
              {text.nights.options.map((n) => (
                <option key={n} value={n}>
                  {n}
                  {text.nights.suffix}
                </option>
              ))}
            </select>
          </div>
          <SelectField
            id="adults"
            {...text.adults}
            value={form.adults}
            onChange={form.setAdults}
            classes={selectField}
          />
          <SelectField
            id="kids"
            {...text.kids}
            value={form.kids}
            onChange={form.setKids}
            classes={selectField}
          />
        </div>
        <p className={`${hint} mt-3.5`}>{text.hint}</p>
      </fieldset>
      <div className={nav}>
        <span />
        <button type="button" className={primary} onClick={form.leaveStay}>
          {text.next}
        </button>
      </div>
    </section>
  );
}
