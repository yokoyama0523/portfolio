import { quote } from "../content/quote";
import { QuoteField } from "./QuoteField";
import { QuoteFieldset } from "./QuoteFieldset";
import { QuoteInput } from "./QuoteInput";
import { QuoteSelect } from "./QuoteSelect";
import { StepNav } from "./StepNav";
import { type ContactField, type QuoteForm, type RequiredField, STEP } from "./useQuoteForm";

const text = quote.contact;

type Input = { id: Exclude<ContactField, "industry">; type: string; required?: RequiredField };

const inputs: Input[] = [
  { id: "company", type: "text", required: "company" },
  { id: "dept", type: "text" },
  { id: "name", type: "text", required: "name" },
  { id: "tel", type: "tel", required: "tel" },
  { id: "email", type: "email", required: "email" },
];

export function ContactPane({ form }: { form: QuoteForm }) {
  return (
    <section>
      <QuoteFieldset legend={text.legend}>
        <div className="grid grid-cols-two gap-x-5 gap-y-4 max-sm:grid-cols-one">
          {inputs.map(({ id, type, required }) => {
            const field = text[id];
            const invalid = required ? form.invalid.includes(required) : false;
            return (
              <QuoteField
                key={id}
                id={id}
                label={field.label}
                required={required && quote.required}
                error={"error" in field ? field.error : undefined}
                invalid={invalid}
              >
                <QuoteInput
                  ref={
                    required
                      ? (element) => {
                          form.fieldRefs.current[required] = element;
                        }
                      : undefined
                  }
                  type={type}
                  id={id}
                  name={id}
                  required={Boolean(required)}
                  aria-invalid={invalid}
                  aria-describedby={invalid ? `${id}-error` : undefined}
                  placeholder={field.placeholder}
                  value={form.contact[id]}
                  onChange={(event) => form.updateContact(id, event.target.value)}
                />
              </QuoteField>
            );
          })}
          <QuoteField id="industry" label={text.industry.label}>
            <QuoteSelect
              id="industry"
              options={text.industry.options}
              value={form.contact.industry}
              onChange={(value) => form.updateContact("industry", value)}
            />
          </QuoteField>
        </div>
      </QuoteFieldset>
      <StepNav
        back={{ label: quote.back, onClick: () => form.go(STEP.content) }}
        next={{ label: quote.next.contact, onClick: form.leaveContact }}
      />
    </section>
  );
}
