import { Checkbox } from "../components/ui/checkbox";
import { Label } from "../components/ui/label";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";
import { quote } from "../content/quote";
import { ChoiceChip } from "./ChoiceChip";
import { QuoteFieldset } from "./QuoteFieldset";
import { QuoteSelect } from "./QuoteSelect";
import type { QuoteForm } from "./useQuoteForm";

const text = quote.visit;

export function VisitFields({ form }: { form: QuoteForm }) {
  return (
    <div>
      <QuoteFieldset legend={text.slotLegend} hint={text.slotHint}>
        <RadioGroup
          name="slot"
          aria-label={text.slotLegend}
          value={form.slot}
          onValueChange={form.setSlot}
          className="grid-cols-slots gap-2"
        >
          {form.slots.map((slot, i) => {
            const id = `slot-${i}`;
            return (
              <Label
                key={slot.label}
                htmlFor={id}
                className="relative block cursor-pointer border border-line bg-white p-3 text-13.5 leading-body font-normal has-aria-checked:outline-2 has-aria-checked:-outline-offset-1 has-aria-checked:outline-ink has-disabled:cursor-not-allowed has-disabled:opacity-50 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-blue"
              >
                <RadioGroupItem
                  id={id}
                  value={slot.label}
                  disabled={slot.full}
                  className="sr-only"
                />
                <b className="block font-medium">{slot.title}</b>
                <small className="text-11 text-mute">{slot.full ? text.full : text.open}</small>
              </Label>
            );
          })}
        </RadioGroup>
      </QuoteFieldset>
      <QuoteFieldset legend={text.interestLegend}>
        <div className="flex flex-wrap gap-2.5">
          {text.interests.map((interest, i) => {
            const id = `interest-${i}`;
            return (
              <ChoiceChip key={interest} htmlFor={id}>
                <Checkbox
                  id={id}
                  value={interest}
                  checked={form.interests.includes(interest)}
                  onCheckedChange={() => form.toggleInterest(interest)}
                  className="sr-only"
                />
                {interest}
              </ChoiceChip>
            );
          })}
        </div>
      </QuoteFieldset>
      <QuoteFieldset legend={text.peopleLegend}>
        <QuoteSelect
          id="people"
          label={text.peopleLegend}
          options={text.people}
          value={form.people}
          onChange={form.setPeople}
          className="max-w-people"
        />
      </QuoteFieldset>
    </div>
  );
}
