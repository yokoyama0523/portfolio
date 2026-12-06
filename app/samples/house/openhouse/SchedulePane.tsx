import { ToggleGroup, ToggleGroupItem } from "../components/ui/toggle-group";
import { openhouse } from "../content/openhouse";
import { cn } from "../lib/utils";
import { OpenhouseFieldset } from "./OpenhouseFieldset";
import { StepNav } from "./StepNav";
import { type OpenhouseForm, STEP } from "./useOpenhouseForm";

const text = openhouse.schedule;

type Status = keyof typeof text.status;

const tone: Record<Status, string> = { open: "text-mute", few: "text-wood", full: "text-err" };

export function SchedulePane({ form }: { form: OpenhouseForm }) {
  return (
    <section>
      <OpenhouseFieldset legend={text.legend} hint={text.hint}>
        <ToggleGroup
          type="single"
          spacing={2}
          aria-label={text.legend}
          value={form.slot}
          onValueChange={(value) => value && form.setSlot(value)}
          className="grid w-full grid-cols-two items-start gap-4 max-sm:grid-cols-one"
        >
          {text.days.map((day) => (
            <div key={day.label}>
              <h3 className="mb-2 text-14 font-normal tracking-12">
                {day.title}
                <small className="ml-2 text-11 text-mute">{day.note}</small>
              </h3>
              {day.slots.map((slot) => {
                const value = form.slotValue(day.label, slot.time);
                const status = slot.status as Status;
                return (
                  <ToggleGroupItem
                    key={value}
                    value={value}
                    disabled={status === "full"}
                    aria-label={`${day.label} ${slot.time} ${text.status[status]}`}
                    className="mb-2 h-auto w-full justify-between rounded-none border border-line bg-white px-3.5 py-3 font-light hover:bg-white hover:text-sumi on:bg-white on:text-sumi on:outline-2 on:-outline-offset-1 on:outline-solid on:outline-sumi"
                  >
                    <b className="text-15 font-normal">{slot.time}</b>
                    <small className={cn("text-11", tone[status])}>{text.status[status]}</small>
                  </ToggleGroupItem>
                );
              })}
            </div>
          ))}
        </ToggleGroup>
      </OpenhouseFieldset>
      <StepNav next={{ label: text.next, onClick: () => form.go(STEP.family) }} />
    </section>
  );
}
