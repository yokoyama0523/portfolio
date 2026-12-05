import { quote } from "../content/quote";
import { control, fieldset, hidden, hint, legend, option, options } from "./ui";
import type { QuoteForm } from "./useQuoteForm";

const text = quote.visit;

export function VisitFields({ form }: { form: QuoteForm }) {
  return (
    <div>
      <fieldset className={fieldset}>
        <legend className={legend}>{text.slotLegend}</legend>
        <p className={hint}>{text.slotHint}</p>
        <div className="grid grid-cols-slots gap-2">
          {form.slots.map((slot) => (
            <label
              key={slot.label}
              className="relative cursor-pointer border border-line bg-white p-3 has-checked:outline-2 has-checked:-outline-offset-1 has-checked:outline-ink has-disabled:cursor-not-allowed has-disabled:opacity-50"
            >
              <input
                className={hidden}
                type="radio"
                name="slot"
                value={slot.label}
                disabled={slot.full}
                checked={form.slot === slot.label}
                onChange={() => form.setSlot(slot.label)}
              />
              <b className="block font-medium">{slot.title}</b>
              <small className="text-11 text-mute">{slot.full ? text.full : text.open}</small>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className={fieldset}>
        <legend className={legend}>{text.interestLegend}</legend>
        <div className={options}>
          {text.interests.map((interest) => (
            <label key={interest} className={option}>
              <input
                className={hidden}
                type="checkbox"
                value={interest}
                checked={form.interests.includes(interest)}
                onChange={() => form.toggleInterest(interest)}
              />
              {interest}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className={fieldset}>
        <legend className={legend}>{text.peopleLegend}</legend>
        <select
          className={`${control} max-w-people`}
          aria-label={text.peopleLegend}
          value={form.people}
          onChange={(event) => form.setPeople(event.target.value)}
        >
          {text.people.map((choice) => (
            <option key={choice}>{choice}</option>
          ))}
        </select>
      </fieldset>
    </div>
  );
}
