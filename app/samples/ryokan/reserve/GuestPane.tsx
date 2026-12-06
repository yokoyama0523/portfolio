import { Textarea } from "../components/ui/textarea";
import { reserve } from "../content/reserve";
import { ReserveField } from "./ReserveField";
import { ReserveFieldset } from "./ReserveFieldset";
import { ReserveInput } from "./ReserveInput";
import { ReserveSelect } from "./ReserveSelect";
import { StepNav } from "./StepNav";
import { STEP, type StayForm } from "./useStayForm";

const text = reserve.guest;

const required = [
  { id: "name", type: "text" },
  { id: "kana", type: "text" },
  { id: "tel", type: "tel" },
  { id: "email", type: "email" },
] as const;

export function GuestPane({ form }: { form: StayForm }) {
  const { fields } = form;
  return (
    <section>
      <ReserveFieldset legend={text.legend}>
        <div className="grid grid-cols-two gap-x-5.5 gap-y-4.5">
          {required.map(({ id, type }) => {
            const invalid = fields.isInvalid(id);
            return (
              <ReserveField
                key={id}
                id={id}
                label={text[id].label}
                required={reserve.required}
                error={text[id].error}
                invalid={invalid}
              >
                <ReserveInput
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
              </ReserveField>
            );
          })}
          <ReserveField id="pref" label={text.pref.label}>
            <ReserveSelect
              id="pref"
              options={text.pref.options}
              value={fields.values.pref}
              onChange={(value) => fields.update("pref", value)}
            />
          </ReserveField>
          <ReserveField id="arrive" label={text.arrive.label}>
            <ReserveSelect
              id="arrive"
              options={text.arrive.options}
              value={fields.values.arrive}
              onChange={(value) => fields.update("arrive", value)}
            />
          </ReserveField>
          <ReserveField id="note" label={text.note.label} className="col-span-full">
            <Textarea
              id="note"
              name="note"
              className="min-h-22.5 resize-y rounded-none border-0 border-b border-fg bg-transparent px-0 py-2.5 text-13.5 font-light tracking-6 text-fg shadow-none placeholder:text-placeholder md:text-13.5"
              placeholder={text.note.placeholder}
              value={fields.values.note}
              onChange={(event) => fields.update("note", event.target.value)}
            />
          </ReserveField>
        </div>
      </ReserveFieldset>
      <StepNav
        back={{ label: reserve.back, onClick: () => form.go(STEP.room) }}
        next={{ label: text.next, onClick: form.leaveGuest }}
      />
    </section>
  );
}
