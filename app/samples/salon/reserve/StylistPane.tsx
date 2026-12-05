import { Img } from "~/samples/shared/Img";
import { reserve } from "../content/reserve";
import { fieldset, ghost, hint, legend, nav, primary } from "./ui";
import { type ReserveForm, STEP } from "./useReserveForm";

const text = reserve.stylist;
const photo =
  "aspect-3/4 overflow-hidden border border-transparent bg-empty grayscale transition-filter duration-500 group-has-checked:filter-none group-has-checked:outline-2 group-has-checked:outline-offset-3 group-has-checked:outline-ink group-has-focus-visible:outline-2 group-has-focus-visible:outline-ink";

export function StylistPane({ form }: { form: ReserveForm }) {
  return (
    <section>
      <fieldset className={fieldset}>
        <legend className={legend}>{text.legend}</legend>
        <p className={hint}>{text.hint}</p>
        <div className="grid grid-cols-stylists gap-3">
          {text.options.map((option) => (
            <label key={option.name} className="group relative cursor-pointer">
              <input
                type="radio"
                name="stylist"
                value={option.name}
                checked={form.stylist === option.name}
                onChange={() => form.setStylist(option.name)}
                className="absolute size-0 opacity-0"
              />
              {option.image ? (
                <div className={photo}>
                  <Img className="size-full object-cover" image={option.image} />
                </div>
              ) : (
                <div className={`${photo} grid place-items-center font-en text-22 text-mute`}>
                  {text.anyLabel}
                </div>
              )}
              <b className="mt-2 block text-13 font-normal">{option.name}</b>
              <small className="block text-11 text-mute">{option.note}</small>
            </label>
          ))}
        </div>
      </fieldset>
      <div className={nav}>
        <button type="button" className={ghost} onClick={() => form.go(STEP.menu)}>
          {reserve.back}
        </button>
        <button type="button" className={primary} onClick={() => form.go(STEP.date)}>
          {text.next}
        </button>
      </div>
    </section>
  );
}
