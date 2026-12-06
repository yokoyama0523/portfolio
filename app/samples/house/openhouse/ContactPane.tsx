import { Textarea } from "../components/ui/textarea";
import { openhouse } from "../content/openhouse";
import { OpenhouseField } from "./OpenhouseField";
import { OpenhouseFieldset } from "./OpenhouseFieldset";
import { OpenhouseInput } from "./OpenhouseInput";
import { OpenhouseSelect } from "./OpenhouseSelect";
import { StepNav } from "./StepNav";
import { type OpenhouseForm, STEP } from "./useOpenhouseForm";

const text = openhouse.contact;

const required = [
  { id: "name", type: "text" },
  { id: "kana", type: "text" },
  { id: "tel", type: "tel" },
  { id: "email", type: "email" },
] as const;

export function ContactPane({ form }: { form: OpenhouseForm }) {
  const { fields } = form;
  return (
    <section>
      <OpenhouseFieldset legend={text.legend}>
        <div className="grid grid-cols-two gap-x-5 gap-y-4 max-sm:grid-cols-one">
          {required.map(({ id, type }) => {
            const invalid = fields.isInvalid(id);
            return (
              <OpenhouseField
                key={id}
                id={id}
                label={text[id].label}
                required={openhouse.required}
                error={text[id].error}
                invalid={invalid}
              >
                <OpenhouseInput
                  ref={fields.register(id)}
                  type={type}
                  id={id}
                  name={id}
                  required
                  aria-invalid={invalid}
                  aria-describedby={invalid ? `${id}-error` : undefined}
                  placeholder={text[id].placeholder}
                  value={fields.values[id]}
                  onChange={(event) => fields.update(id, event.target.value)}
                />
              </OpenhouseField>
            );
          })}
          <OpenhouseField id="area" label={text.area.label}>
            <OpenhouseInput
              id="area"
              name="area"
              placeholder={text.area.placeholder}
              value={fields.values.area}
              onChange={(event) => fields.update("area", event.target.value)}
            />
          </OpenhouseField>
          <OpenhouseField id="source" label={text.source.label}>
            <OpenhouseSelect
              id="source"
              options={text.source.options}
              value={fields.values.source}
              onChange={(value) => fields.update("source", value)}
            />
          </OpenhouseField>
          <OpenhouseField id="note" label={text.note.label} className="col-span-full">
            <Textarea
              id="note"
              name="note"
              className="min-h-22.5 resize-y rounded-none border-0 border-b border-sumi bg-transparent px-0 py-2.5 text-13.5 font-light tracking-normal shadow-none placeholder:text-placeholder md:text-13.5"
              placeholder={text.note.placeholder}
              value={fields.values.note}
              onChange={(event) => fields.update("note", event.target.value)}
            />
          </OpenhouseField>
        </div>
      </OpenhouseFieldset>
      <StepNav
        back={{ label: openhouse.back, onClick: () => form.go(STEP.family) }}
        next={{ label: text.next, onClick: form.leaveContact }}
      />
    </section>
  );
}
