import { Link } from "react-router";
import { checkout } from "../content/checkout";
import { store, yen } from "../content/store";
import { CheckoutButton } from "./CheckoutButton";
import type { Checkout } from "./useCheckout";

const text = checkout.done;

export function DonePane({ form }: { form: Checkout }) {
  return (
    <section className="py-5 text-center">
      <h2 className="font-min text-24 font-normal tracking-30">{text.title}</h2>
      <div className="mt-4 mb-1 font-min text-28 tracking-10">
        <small className="block font-got text-10.5 tracking-24 text-sumi-2">{text.number}</small>
        <span>{form.receipt}</span>
      </div>
      <p className="my-p text-sumi-2">
        {text.summary(yen(form.placed?.totals.total ?? 0), form.method)}
      </p>
      <div className="mx-auto mt-6 max-w-box border border-line bg-ash px-5.5 py-4.5 text-left text-12">
        <b className="mb-1.5 block font-min font-normal tracking-16">{text.boxTitle}</b>
        {text.boxText}
      </div>
      <p className="mt-6.5 mb-p">
        <CheckoutButton asChild tone="ghost">
          <Link to={store.paths.home}>{checkout.backToShop}</Link>
        </CheckoutButton>
      </p>
    </section>
  );
}
