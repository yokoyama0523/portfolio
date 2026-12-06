import { Textarea } from "../components/ui/textarea";
import { reserve } from "../content/reserve";
import { ReserveField } from "./ReserveField";
import { ReserveFieldset } from "./ReserveFieldset";
import { ReserveInput } from "./ReserveInput";
import { ReserveSelect } from "./ReserveSelect";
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
        <div className="grid grid-cols-two gap-x-5 gap-y-4 max-sm:grid-cols-one">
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
                  type={type}
                  id={id}
                  name={id}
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
          <ReserveField id="visit" label={text.visit.label}>
            <ReserveSelect
              id="visit"
              options={text.visit.options}
              value={fields.values.visit}
              onChange={(value) => fields.update("visit", value)}
            />
          </ReserveField>
          <ReserveField id="hair" label={text.hair.label}>
            <ReserveSelect
              id="hair"
              options={text.hair.options}
              value={fields.values.hair}
              onChange={(value) => fields.update("hair", value)}
            />
          </ReserveField>
          <ReserveField id="note" label={text.note.label} className="col-span-full">
            <Textarea
              id="note"
              name="note"
              className="min-h-22.5 resize-y rounded-none border-0 border-b border-ink bg-transparent px-0 py-2.5 text-13.5 font-light text-ink shadow-none placeholder:text-placeholder md:text-13.5"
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
