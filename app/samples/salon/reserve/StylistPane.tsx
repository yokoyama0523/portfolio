import type { ReactNode } from "react";
import { Img } from "../components/Img";
import { Label } from "../components/ui/label";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";
import { reserve } from "../content/reserve";
import { cn } from "../lib/utils";
import { ReserveFieldset } from "./ReserveFieldset";
import { StepNav } from "./StepNav";
import { type ReserveForm, STEP } from "./useReserveForm";

const text = reserve.stylist;

function Portrait({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={cn(
        "aspect-3/4 overflow-hidden border border-transparent bg-empty grayscale transition-filter duration-500 group-has-aria-checked:outline-2 group-has-aria-checked:outline-offset-3 group-has-aria-checked:outline-ink group-has-aria-checked:filter-none group-has-focus-visible:outline-2 group-has-focus-visible:outline-ink",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function StylistPane({ form }: { form: ReserveForm }) {
  return (
    <section>
      <ReserveFieldset legend={text.legend} hint={text.hint}>
        <RadioGroup
          name="stylist"
          value={form.stylist}
          onValueChange={form.setStylist}
          className="grid-cols-stylists gap-3"
        >
          {text.options.map((option, i) => {
            const id = `stylist-${i}`;
            return (
              <Label
                key={option.name}
                htmlFor={id}
                className="group relative block w-full cursor-pointer text-13.5 leading-body font-light"
              >
                <RadioGroupItem id={id} value={option.name} className="sr-only" />
                {option.image ? (
                  <Portrait>
                    <Img className="size-full object-cover" image={option.image} />
                  </Portrait>
                ) : (
                  <Portrait className="grid place-items-center font-en text-22 text-mute">
                    {text.anyLabel}
                  </Portrait>
                )}
                <b className="mt-2 block text-13 font-normal">{option.name}</b>
                <small className="block text-11 text-mute">{option.note}</small>
              </Label>
            );
          })}
        </RadioGroup>
      </ReserveFieldset>
      <StepNav
        back={{ label: reserve.back, onClick: () => form.go(STEP.menu) }}
        next={{ label: text.next, onClick: () => form.go(STEP.date) }}
      />
    </section>
  );
}
