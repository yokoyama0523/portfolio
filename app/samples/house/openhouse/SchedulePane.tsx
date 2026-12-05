import { Choice } from "~/samples/shared/form/Choice";
import { openhouse } from "../content/openhouse";
import { fieldset, hidden, hint, legend, nav, primary } from "./ui";
import { type OpenhouseForm, STEP } from "./useOpenhouseForm";

const text = openhouse.schedule;
const tone = { open: "text-mute", few: "text-wood", full: "text-err" };
const slotClass =
  "relative mb-2 flex cursor-pointer items-center justify-between border border-line bg-white px-3.5 py-3 has-checked:outline-2 has-checked:-outline-offset-1 has-checked:outline-sumi has-disabled:cursor-not-allowed has-disabled:opacity-50 has-focus-visible:outline-2 has-focus-visible:outline-wood";

export function SchedulePane({ form }: { form: OpenhouseForm }) {
  return (
    <section>
      <fieldset className={fieldset}>
        <legend className={legend}>{text.legend}</legend>
        <p className={hint}>{text.hint}</p>
        <div className="grid grid-cols-two gap-4 max-sm:grid-cols-one">
          {text.days.map((day) => (
            <div key={day.label}>
              <h3 className="mb-2 text-14 font-normal tracking-12">
                {day.title}
                <small className="ml-2 text-11 text-mute">{day.note}</small>
              </h3>
              {day.slots.map((slot) => {
                const value = form.slotValue(day.label, slot.time);
                return (
                  <Choice
                    key={value}
                    type="radio"
                    name="slot"
                    value={value}
                    className={slotClass}
                    inputClassName={hidden}
                    checked={form.slot === value}
                    disabled={slot.status === "full"}
                    onChange={() => form.setSlot(value)}
                  >
                    <b className="text-15 font-normal">{slot.time}</b>
                    <small className={`text-11 ${tone[slot.status as keyof typeof tone]}`}>
                      {text.status[slot.status as keyof typeof text.status]}
                    </small>
                  </Choice>
                );
              })}
            </div>
          ))}
        </div>
      </fieldset>
      <div className={nav}>
        <span />
        <button type="button" className={primary} onClick={() => form.go(STEP.family)}>
          {text.next}
        </button>
      </div>
    </section>
  );
}
