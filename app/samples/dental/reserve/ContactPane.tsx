import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Textarea } from "../components/ui/textarea";
import { reserve } from "../content/reserve";
import { BirthField } from "./BirthField";
import { ReserveField } from "./ReserveField";
import { ReserveFieldset } from "./ReserveFieldset";
import { ReserveInput } from "./ReserveInput";
import { StepNav } from "./StepNav";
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
      <ReserveFieldset legend={text.legend}>
        <div className="grid grid-cols-2 gap-x-6 gap-y-5 max-sm:grid-cols-1">
          {inputs.map(({ id, type, required }) => {
            const invalid = fields.isInvalid(id);
            return (
              <ReserveField
                key={id}
                id={id}
                label={text[id].label}
                required={required ? reserve.required : undefined}
                error={text[id].error}
                invalid={invalid}
              >
                <ReserveInput
                  ref={fields.register(id)}
                  id={id}
                  name={id}
                  type={type}
                  required={required}
                  aria-invalid={invalid}
                  aria-describedby={invalid ? `${id}-error` : undefined}
                  placeholder={text[id].placeholder}
                  value={fields.values[id]}
                  onChange={(event) => fields.update(id, event.target.value)}
                />
              </ReserveField>
            );
          })}
          <BirthField
            id="birth"
            {...text.birth}
            required={reserve.required}
            invalid={fields.isInvalid("birth")}
            inputRef={fields.register("birth")}
            value={fields.values.birth}
            onChange={(value) => fields.update("birth", value)}
          />
          <ReserveField id="who" label={text.who.label}>
            <Select
              name="who"
              value={fields.values.who}
              onValueChange={(value) => fields.update("who", value)}
            >
              <SelectTrigger
                id="who"
                className="min-h-12.5 w-full rounded-box bg-paper px-3.5 font-got text-16 leading-relaxed text-ink shadow-none focus-visible:border-ink"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {text.who.options.map((option) => (
                  <SelectItem key={option} value={option} className="text-15">
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </ReserveField>
          <ReserveField id="note" label={text.note.label} className="col-span-full">
            <Textarea
              id="note"
              name="note"
              className="min-h-32 rounded-box bg-paper px-3.5 py-3 font-got text-16 leading-relaxed text-ink shadow-none placeholder:text-placeholder focus-visible:border-ink md:text-16"
              placeholder={text.note.placeholder}
              value={fields.values.note}
              onChange={(event) => fields.update("note", event.target.value)}
            />
          </ReserveField>
        </div>
      </ReserveFieldset>
      <StepNav
        back={{ label: reserve.back, onClick: () => form.go(STEP.date) }}
        next={{ label: text.next, onClick: form.leaveContact }}
      />
    </section>
  );
}
