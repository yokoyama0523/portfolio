import { Textarea } from "../components/ui/textarea";
import { consult } from "../content/consult";
import type { RequiredField } from "./booking";
import { ConsultField } from "./ConsultField";
import { ConsultFieldset } from "./ConsultFieldset";
import { ConsultInput } from "./ConsultInput";
import { StepNav } from "./StepNav";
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
      <ConsultFieldset legend={text.legend}>
        <div className="grid grid-cols-two gap-x-5 gap-y-4 max-sm:grid-cols-one">
          <ConsultField id="company" label={text.company.label}>
            <ConsultInput
              id="company"
              name="company"
              placeholder={text.company.placeholder}
              value={form.values.company}
              onChange={(event) => form.update("company", event.target.value)}
            />
          </ConsultField>
          {requiredInputs.map(({ id, type }) => {
            const invalid = form.invalid.includes(id);
            return (
              <ConsultField
                key={id}
                id={id}
                label={text[id].label}
                required={consult.required}
                error={text[id].error}
                invalid={invalid}
              >
                <ConsultInput
                  ref={(element) => {
                    form.fieldRefs.current[id] = element;
                  }}
                  type={type}
                  id={id}
                  name={id}
                  required
                  aria-invalid={invalid}
                  aria-describedby={invalid ? `${id}-error` : undefined}
                  placeholder={text[id].placeholder}
                  value={form.values[id]}
                  onChange={(event) => form.update(id, event.target.value)}
                />
              </ConsultField>
            );
          })}
          <ConsultField id="note" label={text.note.label} className="col-span-full">
            <Textarea
              id="note"
              name="note"
              className="min-h-25 resize-y rounded-none bg-white px-3 py-2.75 text-14 tracking-normal text-ink shadow-none placeholder:text-placeholder"
              placeholder={text.note.placeholder}
              value={form.values.note}
              onChange={(event) => form.update("note", event.target.value)}
            />
          </ConsultField>
        </div>
      </ConsultFieldset>
      <StepNav
        back={{ label: consult.back, onClick: () => form.go(STEP.schedule) }}
        next={{ label: text.next, onClick: next }}
      />
    </section>
  );
}
