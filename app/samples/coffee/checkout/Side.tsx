import { Link } from "react-router";
import { checkout } from "../content/checkout";
import { store, yen } from "../content/store";
import { plainButton } from "./ui";
import type { Checkout } from "./useCheckout";

const text = checkout.side;

const item = "grid grid-cols-line gap-x-3 gap-y-0.5 border-t border-line py-2.5 text-12.5";
const name = "font-en text-15 font-medium";
const note = "text-smaller text-fg-2";
const qtyButton = `${plainButton} size-6.5`;
const row = "flex justify-between";

export function Side({ form }: { form: Checkout }) {
  const lines = form.placed?.lines ?? form.cart.lines;
  const totals = form.placed?.totals ?? form.totals;
  const editable = !form.placed;
  return (
    <aside className="sticky top-6 rounded-panel border border-line bg-white px-5.5 pt-5.5 pb-4.5 max-md:static max-md:-order-1">
      <h2 className="mb-2.5 font-en text-22 font-medium">{text.title}</h2>
      <div>
        {form.plan && (
          <div className={item}>
            <div>
              <b className={name}>{form.plan.name}</b>
              <small className={note}>{checkout.subscription.sideNote}</small>
            </div>
            <div>{yen(form.plan.price)}</div>
          </div>
        )}
        {lines.map((line) => (
          <div key={line.id} className={item}>
            <div>
              <b className={name}>{line.name}</b>
              <small className={note}>
                {line.jp}　{store.bagSize}
              </small>
              {editable && (
                <div className="mt-1 inline-flex items-center rounded-pill border border-line">
                  <button
                    type="button"
                    className={qtyButton}
                    onClick={() => form.cart.change(line.id, -1)}
                  >
                    −
                  </button>
                  <span className="min-w-5 text-center text-12">{line.count}</span>
                  <button
                    type="button"
                    className={qtyButton}
                    onClick={() => form.cart.change(line.id, 1)}
                  >
                    ＋
                  </button>
                </div>
              )}
            </div>
            <div>{yen(line.price * line.count)}</div>
          </div>
        ))}
        {!form.subscribing && lines.length === 0 && (
          <div className="py-2.5 text-12.5 text-fg-2">
            {text.empty}
            <Link className="underline" to={store.paths.beans}>
              {text.pick}
            </Link>
          </div>
        )}
        <div>
          <div className={`${row} py-1 text-12.5`}>
            <span>{text.subtotal}</span>
            <span>{yen(totals.subtotal)}</span>
          </div>
          <div className={`${row} py-1 text-12.5`}>
            <span>{text.shipping}</span>
            <span>{totals.shipping ? yen(totals.shipping) : text.free}</span>
          </div>
          {totals.fee > 0 && (
            <div className={`${row} py-1 text-12.5`}>
              <span>{text.fee}</span>
              <span>{yen(totals.fee)}</span>
            </div>
          )}
          <div className={`${row} mt-2 border-t border-fg pt-2.5 pb-1 font-en text-20`}>
            <span>{text.total}</span>
            <span>{yen(totals.total)}</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
