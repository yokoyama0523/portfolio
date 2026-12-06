import { useState } from "react";
import { Link } from "react-router";
import { Note } from "../components/Note";
import { ShopButton } from "../components/ShopButton";
import { checkoutPage as text } from "../content/checkout";
import { paths } from "../content/paths";
import { deliveryWhen } from "../store/dates";
import { yen } from "../store/pricing";
import type { Order } from "../store/types";
import { DoneBox } from "./DoneBox";
import { GuestRegister } from "./GuestRegister";
import type { Checkout } from "./useCheckout";

export function DonePane({ order, form }: { order: Order; form: Checkout }) {
  const [placedAsGuest] = useState(!form.user);
  const fastest = form.fastest;
  const time = order.delivery.time === text.delivery.none ? null : order.delivery.time;
  const when =
    order.delivery.date === text.delivery.none && fastest
      ? text.delivery.when(
          text.delivery.fastestNote(fastest.getMonth() + 1, fastest.getDate()),
          time,
        )
      : deliveryWhen(order.delivery);
  return (
    <section className="py-7.5 text-center">
      <h1 className="text-22 font-medium">{text.done.title}</h1>
      <div className="mt-3.5 mb-0.5 font-en text-28 font-bold tracking-4">
        <small className="block font-f text-11 font-normal tracking-10 text-mute">
          {text.done.number}
        </small>
        <span>{order.no}</span>
      </div>
      <Note>{text.done.mail(order.email)}</Note>
      <DoneBox>
        <b className="font-medium">{text.done.when}</b>
        <br />
        {when}
        <b className="mt-2 block font-medium">{text.done.payment}</b>
        {text.done.payMessages[order.pay](yen(order.total), form.settings.cvsDays)}
        <b className="mt-2 block font-medium">{text.done.shipped}</b>
        {text.done.shippedText}
      </DoneBox>
      {placedAsGuest && <GuestRegister order={order} form={form} />}
      <p className="mt-6 flex flex-wrap justify-center gap-2.5">
        <ShopButton tone="g" asChild>
          <Link to={paths.account()}>{text.done.history}</Link>
        </ShopButton>
        <ShopButton asChild>
          <Link to={paths.home}>{text.done.top}</Link>
        </ShopButton>
      </p>
    </section>
  );
}
