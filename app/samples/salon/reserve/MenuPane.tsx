import { Checkbox } from "../components/ui/checkbox";
import { Label } from "../components/ui/label";
import { reserve } from "../content/reserve";
import { ReserveFieldset } from "./ReserveFieldset";
import { StepNav } from "./StepNav";
import { type ReserveForm, STEP } from "./useReserveForm";

const text = reserve.menu;

function Total({ label, value }: { label: string; value: string }) {
  return (
    <span>
      {label}
      <b className="ml-2 font-en text-22 font-medium text-ink">{value}</b>
    </span>
  );
}

export function MenuPane({ form }: { form: ReserveForm }) {
  return (
    <section>
      <ReserveFieldset legend={text.legend}>
        <div className="border-t border-soft-line">
          {text.items.map((item, i) => {
            const id = `menu-${i}`;
            return (
              <Label
                key={item.name}
                htmlFor={id}
                className="grid w-full cursor-pointer grid-cols-menu items-baseline gap-3.5 border-b border-soft-line py-3.5 text-13.5 leading-body font-light"
              >
                <Checkbox
                  id={id}
                  name="menu"
                  value={item.name}
                  checked={form.menus.includes(item.name)}
                  onCheckedChange={() => form.toggleMenu(item.name)}
                  className="relative top-0.5 rounded-none border-ink shadow-none"
                />
                <span>
                  <b className="text-14 font-normal">{item.name}</b>
                  <small className="block text-11.5 text-mute">{item.note}</small>
                </span>
                <span className="font-en text-17 whitespace-nowrap">{text.yen(item.price)}</span>
              </Label>
            );
          })}
        </div>
        <div className="flex justify-between py-3.5 text-12.5 text-mute">
          <Total label={text.durationLabel} value={text.minutes(form.totals.minutes)} />
          <Total label={text.totalLabel} value={text.yen(form.totals.yen)} />
        </div>
      </ReserveFieldset>
      <StepNav
        next={{
          label: text.next,
          disabled: form.menus.length === 0,
          onClick: () => form.go(STEP.stylist),
        }}
      />
    </section>
  );
}
