import { Link } from "react-router";
import { checkout } from "../content/checkout";
import { store, yen } from "../content/store";
import { CheckoutButton } from "./CheckoutButton";
import type { Checkout } from "./useCheckout";

export function DonePane({ form }: { form: Checkout }) {
  const mode = form.subscribing ? checkout.subscription : checkout.order;
  const total = form.placed?.totals.total ?? 0;
  return (
    <section className="py-5 text-center">
      <h2 className="font-en text-40 leading-snug font-medium">{checkout.done.title}</h2>
      <div className="mt-4 mb-1 font-en text-28">
        <small className="block font-maru text-11 tracking-20 text-fg-2">
          {checkout.done.number}
        </small>
        <span>{form.receipt}</span>
      </div>
      <p className="my-p text-fg-2">{checkout.done.summary(yen(total), form.method)}</p>
      <div className="mx-auto mt-6 max-w-box rounded-box border border-line bg-white px-5.5 py-4.5 text-left text-12.5">
        <b className="mb-1.5 block font-medium">{mode.doneTitle}</b>
        {mode.doneText}
      </div>
      <p className="mt-6.5 mb-p">
        <CheckoutButton asChild tone="ghost">
          <Link to={store.paths.home}>{checkout.backToShop}</Link>
        </CheckoutButton>
      </p>
    </section>
  );
}
