import { Choice } from "~/samples/shared/form/Choice";
import { SelectField } from "~/samples/shared/form/SelectField";
import { openhouse } from "../content/openhouse";
import {
  fieldset,
  ghost,
  grid,
  hidden,
  hint,
  legend,
  nav,
  options,
  primary,
  selectField,
} from "./ui";
import { type OpenhouseForm, STEP } from "./useOpenhouseForm";

const text = openhouse.family;
const option =
  "relative cursor-pointer border border-line bg-white px-4 py-2.25 text-13 has-checked:border-sumi has-checked:bg-sumi has-checked:text-white";

export function FamilyPane({ form }: { form: OpenhouseForm }) {
  return (
    <section>
      <fieldset className={fieldset}>
        <legend className={legend}>{text.legend}</legend>
        <p className={hint}>{text.hint}</p>
        <div className={grid}>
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
      </fieldset>
      <fieldset className={fieldset}>
        <legend className={legend}>{text.stageLegend}</legend>
        <div className={options}>
          {text.stages.map((stage) => (
            <Choice
              key={stage}
              type="radio"
              name="stage"
              value={stage}
              checked={form.stage === stage}
              onChange={() => form.setStage(stage)}
              className={option}
              inputClassName={hidden}
            >
              {stage}
            </Choice>
          ))}
        </div>
      </fieldset>
      <fieldset className={fieldset}>
        <legend className={legend}>{text.interestLegend}</legend>
        <div className={options}>
          {text.interests.map((interest) => (
            <Choice
              key={interest}
              type="checkbox"
              name="interest"
              value={interest}
              checked={form.interests.includes(interest)}
              onChange={() => form.toggleInterest(interest)}
              className={option}
              inputClassName={hidden}
            >
              {interest}
            </Choice>
          ))}
        </div>
      </fieldset>
      <fieldset className={fieldset}>
        <legend className={legend}>{text.accessLegend}</legend>
        <div className={options}>
          {text.access.map((choice) => (
            <Choice
              key={choice.value}
              type="radio"
              name="access"
              value={choice.value}
              checked={form.access === choice.value}
              onChange={() => form.setAccess(choice.value)}
              className={option}
              inputClassName={hidden}
            >
              {choice.label}
            </Choice>
          ))}
        </div>
      </fieldset>
      <div className={nav}>
        <button type="button" className={ghost} onClick={() => form.go(STEP.schedule)}>
          {openhouse.back}
        </button>
        <button type="button" className={primary} onClick={() => form.go(STEP.contact)}>
          {text.next}
        </button>
      </div>
    </section>
  );
}
