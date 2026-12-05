import { Link } from "react-router";
import { Img } from "~/samples/shared/Img";
import { checkout } from "../content/checkout";
import { store, yen } from "../content/store";
import { plainButton } from "../ui";
import type { Checkout } from "./useCheckout";

const text = checkout.side;
const row = "flex justify-between";
const line = `${row} py-1 text-12`;
const step = `${plainButton} size-6`;

export function Side({ form }: { form: Checkout }) {
  const lines = form.placed?.lines ?? form.cart.lines;
  const totals = form.placed?.totals ?? form.totals;
  const editable = !form.placed;
  return (
    <aside className="sticky top-6 border border-line bg-ash p-5.5 max-md:static max-md:-order-1">
      <h2 className="mb-2.5 font-min text-18 font-normal tracking-24">{text.title}</h2>
      <div>
        {lines.length === 0 && (
          <div className="py-2.5 text-12 text-sumi-2">
            {text.empty}
            <Link className="underline" to={store.paths.pieces}>
              {text.pick}
            </Link>
          </div>
        )}
        {lines.map((line) => (
          <div
            key={line.id}
            className="grid grid-cols-side items-center gap-3 border-t border-line py-2.5 text-12"
          >
            <Img className="size-13.5 object-cover" image={line.image} />
            <div>
              <b className="block font-min text-14 leading-snug font-normal tracking-12">
                {line.name}
              </b>
              <small className="text-smaller text-sumi-2">{line.maker}</small>
              {editable && (
                <div className="mt-1 inline-flex items-center border border-line">
                  <button
                    type="button"
                    className={step}
                    onClick={() => form.cart.change(line.id, -1)}
                  >
                    −
                  </button>
                  <span className="min-w-5 text-center text-12">{line.count}</span>
                  <button
                    type="button"
                    className={step}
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
        <div>
          <div className={line}>
            <span>{text.subtotal}</span>
            <span>{yen(totals.subtotal)}</span>
          </div>
          <div className={line}>
            <span>{text.shipping}</span>
            <span>{totals.shipping ? yen(totals.shipping) : text.free}</span>
          </div>
          {totals.box > 0 && (
            <div className={line}>
              <span>{text.box}</span>
              <span>{yen(totals.box)}</span>
            </div>
          )}
          {totals.fee > 0 && (
            <div className={line}>
              <span>{text.fee}</span>
              <span>{yen(totals.fee)}</span>
            </div>
          )}
          <div className={`${row} mt-2 border-t border-sumi pt-2.5 pb-1 font-min text-18`}>
            <span>{text.total}</span>
            <span>{yen(totals.total)}</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
