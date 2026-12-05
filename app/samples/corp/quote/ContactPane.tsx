import { quote } from "../content/quote";
import {
  control,
  error,
  fieldset,
  ghostButton,
  label,
  legend,
  nav,
  primary,
  required as requiredMark,
} from "./ui";
import { type ContactField, type QuoteForm, type RequiredField, STEP } from "./useQuoteForm";

const text = quote.contact;

type Input = { id: ContactField; type: string; required?: RequiredField };

const inputs: Input[] = [
  { id: "company", type: "text", required: "company" },
  { id: "dept", type: "text" },
  { id: "name", type: "text", required: "name" },
  { id: "tel", type: "tel", required: "tel" },
  { id: "email", type: "email", required: "email" },
];

const labels = {
  company: text.company,
  dept: text.dept,
  name: text.name,
  tel: text.tel,
  email: text.email,
} as const;

export function ContactPane({ form }: { form: QuoteForm }) {
  return (
    <section>
      <fieldset className={fieldset}>
        <legend className={legend}>{text.legend}</legend>
        <div className="grid grid-cols-two gap-x-5 gap-y-4 max-sm:grid-cols-one">
          {inputs.map(({ id, type, required }) => {
            const field = labels[id as keyof typeof labels];
            const bad = required ? form.invalid.includes(required) : false;
            return (
              <div key={id}>
                <label className={label} htmlFor={id}>
                  {field.label}
                  {required && <em className={requiredMark}>{quote.required}</em>}
                </label>
                <input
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
                  aria-invalid={bad}
                  aria-describedby={required ? `${id}-error` : undefined}
                  className={`${control} peer bad:border-err`}
                  placeholder={field.placeholder}
                  value={form.contact[id]}
                  onChange={(event) => form.updateContact(id, event.target.value)}
                />
                {"error" in field && (
                  <div className={error} id={`${id}-error`}>
                    {field.error}
                  </div>
                )}
              </div>
            );
          })}
          <div>
            <label className={label} htmlFor="industry">
              {text.industry.label}
            </label>
            <select
              id="industry"
              name="industry"
              className={control}
              value={form.contact.industry}
              onChange={(event) => form.updateContact("industry", event.target.value)}
            >
              {text.industry.options.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </div>
        </div>
      </fieldset>
      <div className={nav}>
        <button type="button" className={ghostButton} onClick={() => form.go(STEP.content)}>
          {quote.back}
        </button>
        <button type="button" className={primary} onClick={form.leaveContact}>
          {quote.next.contact}
        </button>
      </div>
    </section>
  );
}
