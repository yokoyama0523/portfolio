import { Link } from "react-router";
import { CountStepper } from "../components/CountStepper";
import { Img } from "../components/Img";
import { checkout } from "../content/checkout";
import { store, yen } from "../content/store";
import type { Checkout } from "./useCheckout";

const text = checkout.side;

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between py-1 text-12">
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}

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
                <CountStepper
                  count={line.count}
                  scale="side"
                  labels={text}
                  canIncrease={line.count < line.stock}
                  onChange={(delta) => form.cart.change(line.id, delta)}
                />
              )}
            </div>
            <div>{yen(line.price * line.count)}</div>
          </div>
        ))}
        <div>
          <Row label={text.subtotal} value={yen(totals.subtotal)} />
          <Row label={text.shipping} value={totals.shipping ? yen(totals.shipping) : text.free} />
          {totals.box > 0 && <Row label={text.box} value={yen(totals.box)} />}
          {totals.fee > 0 && <Row label={text.fee} value={yen(totals.fee)} />}
          <div className="mt-2 flex justify-between border-t border-sumi pt-2.5 pb-1 font-min text-18">
            <span>{text.total}</span>
            <span>{yen(totals.total)}</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
