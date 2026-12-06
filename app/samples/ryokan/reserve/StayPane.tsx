import { reserve } from "../content/reserve";
import { ReserveField } from "./ReserveField";
import { ReserveFieldset } from "./ReserveFieldset";
import { ReserveInput } from "./ReserveInput";
import { ReserveSelect } from "./ReserveSelect";
import { StepNav } from "./StepNav";
import type { StayForm } from "./useStayForm";

const text = reserve.stay;

export function StayPane({ form }: { form: StayForm }) {
  return (
    <section>
      <ReserveFieldset legend={text.legend}>
        <div className="grid grid-cols-four gap-x-5.5 gap-y-4.5 max-md:grid-cols-two">
          <ReserveField
            id="date"
            label={text.date}
            required={reserve.required}
            error={text.dateError}
            invalid={form.dateInvalid}
          >
            <ReserveInput
              type="date"
              id="date"
              name="date"
              required
              min={form.minDate || undefined}
              aria-invalid={form.dateInvalid}
              aria-describedby={form.dateInvalid ? "date-error" : undefined}
              className="datetime:py-px"
              value={form.date}
              onChange={(event) => form.changeDate(event.target.value)}
            />
          </ReserveField>
          <ReserveField id="nights" label={text.nights.label}>
            <ReserveSelect
              id="nights"
              options={text.nights.options}
              suffix={text.nights.suffix}
              value={form.nights}
              onChange={form.setNights}
            />
          </ReserveField>
          <ReserveField id="adults" label={text.adults.label}>
            <ReserveSelect
              id="adults"
              options={text.adults.options}
              value={form.adults}
              onChange={form.setAdults}
            />
          </ReserveField>
          <ReserveField id="kids" label={text.kids.label}>
            <ReserveSelect
              id="kids"
              options={text.kids.options}
              value={form.kids}
              onChange={form.setKids}
            />
          </ReserveField>
        </div>
        <p className="mt-3.5 mb-3 text-12 text-fg-2">{text.hint}</p>
      </ReserveFieldset>
      <StepNav next={{ label: text.next, onClick: form.leaveStay }} />
    </section>
  );
}
