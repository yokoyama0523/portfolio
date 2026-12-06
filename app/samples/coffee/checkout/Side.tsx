import type { ReactNode } from "react";
import { Link } from "react-router";
import { CountStepper } from "../components/CountStepper";
import { checkout } from "../content/checkout";
import { store, yen } from "../content/store";
import type { Checkout } from "./useCheckout";

const text = checkout.side;

function Item({
  name,
  note,
  price,
  children,
}: {
  name: string;
  note: string;
  price: string;
  children?: ReactNode;
}) {
  return (
    <div className="grid grid-cols-line gap-x-3 gap-y-0.5 border-t border-line py-2.5 text-12.5">
      <div>
        <b className="font-en text-15 font-medium">{name}</b>
        <small className="block text-smaller text-fg-2">{note}</small>
        {children}
      </div>
      <div>{price}</div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between py-1 text-12.5">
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
    <aside className="sticky top-6 rounded-panel border border-line bg-white px-5.5 pt-5.5 pb-4.5 max-md:static max-md:-order-1">
      <h2 className="mb-2.5 font-en text-22 font-medium">{text.title}</h2>
      <div>
        {form.plan && (
          <Item
            name={form.plan.name}
            note={checkout.subscription.sideNote}
            price={yen(form.plan.price)}
          />
        )}
        {lines.map((line) => (
          <Item
            key={line.id}
            name={line.name}
            note={`${line.jp}　${store.bagSize}`}
            price={yen(line.price * line.count)}
          >
            {editable && (
              <CountStepper
                count={line.count}
                size="side"
                labels={text}
                onChange={(delta) => form.cart.change(line.id, delta)}
              />
            )}
          </Item>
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
          <Row label={text.subtotal} value={yen(totals.subtotal)} />
          <Row label={text.shipping} value={totals.shipping ? yen(totals.shipping) : text.free} />
          {totals.fee > 0 && <Row label={text.fee} value={yen(totals.fee)} />}
          <div className="mt-2 flex justify-between border-t border-fg pt-2.5 pb-1 font-en text-20">
            <span>{text.total}</span>
            <span>{yen(totals.total)}</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
