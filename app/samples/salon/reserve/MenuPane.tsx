import { reserve } from "../content/reserve";
import { fieldset, legend, nav, primary } from "./ui";
import { type ReserveForm, STEP } from "./useReserveForm";

const text = reserve.menu;
const total = "ml-2 font-en text-22 font-medium text-ink";

export function MenuPane({ form }: { form: ReserveForm }) {
  return (
    <section>
      <fieldset className={fieldset}>
        <legend className={legend}>{text.legend}</legend>
        <div className="border-t border-soft-line">
          {text.items.map((item) => (
            <label
              key={item.name}
              className="grid cursor-pointer grid-cols-menu items-baseline gap-3.5 border-b border-soft-line py-3.5"
            >
              <input
                type="checkbox"
                name="menu"
                value={item.name}
                checked={form.menus.includes(item.name)}
                onChange={() => form.toggleMenu(item.name)}
                className="relative top-0.5 m-0 size-4 accent-ink"
              />
              <span>
                <b className="text-14 font-normal">{item.name}</b>
                <small className="block text-11.5 text-mute">{item.note}</small>
              </span>
              <span className="font-en text-17 whitespace-nowrap">{text.yen(item.price)}</span>
            </label>
          ))}
        </div>
        <div className="flex justify-between py-3.5 text-12.5 text-mute">
          <span>
            {text.durationLabel} <b className={total}>{text.minutes(form.totals.minutes)}</b>
          </span>
          <span>
            {text.totalLabel}
            <b className={total}>{text.yen(form.totals.yen)}</b>
          </span>
        </div>
      </fieldset>
      <div className={nav}>
        <span />
        <button
          type="button"
          className={primary}
          disabled={form.menus.length === 0}
          onClick={() => form.go(STEP.stylist)}
        >
          {text.next}
        </button>
      </div>
    </section>
  );
}
