import { useState } from "react";
import { Link } from "react-router";
import { checkoutPage as text } from "../content/checkout";
import { paths } from "../content/paths";
import { deliveryWhen } from "../store/dates";
import { yen } from "../store/pricing";
import { useShop } from "../store/ShopContext";
import type { Order } from "../store/types";
import { btn, control, fields, label, note, wide } from "../ui";
import type { Checkout } from "./useCheckout";

const box = "mx-auto mt-6 max-w-box border border-line px-5 py-4 text-left text-12.5";
const boxHead = "mt-2 block font-medium";

function GuestRegister({ order, form }: { order: Order; form: Checkout }) {
  const { auth } = useShop();
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [done, setDone] = useState(false);
  const copy = text.done.register;

  const register = () => {
    if (password.length < copy.minLength) {
      setMessage(copy.short);
      return;
    }
    const address = form.currentAddress();
    if (!auth.register(order.email, password, address.name, address.kana)) {
      setMessage(copy.taken);
      return;
    }
    auth.save(order.email, { tel: address.tel, addresses: [{ ...address, main: true }] });
    setMessage(copy.done);
    setDone(true);
  };

  return (
    <div className={box}>
      <b className="font-medium">{copy.title}</b>
      <div className={`${fields} mt-2.5`}>
        <div className={wide}>
          <label className={label} htmlFor="rpw">
            {copy.password}
          </label>
          <input
            className={control}
            type="password"
            id="rpw"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>
      </div>
      <button
        type="button"
        className={`${btn("ink", "sm")} mt-2.5`}
        disabled={done}
        onClick={register}
      >
        {copy.button}
      </button>
      <div className={`${note} mt-1.5`} role="status">
        {message}
      </div>
    </div>
  );
}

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
      <p className={note}>{text.done.mail(order.email)}</p>
      <div className={box}>
        <b className="font-medium">{text.done.when}</b>
        <br />
        {when}
        <b className={boxHead}>{text.done.payment}</b>
        {text.done.payMessages[order.pay](yen(order.total), form.settings.cvsDays)}
        <b className={boxHead}>{text.done.shipped}</b>
        {text.done.shippedText}
      </div>
      {placedAsGuest && <GuestRegister order={order} form={form} />}
      <p className="mt-6 flex flex-wrap justify-center gap-2.5">
        <Link className={btn("g")} to={paths.account()}>
          {text.done.history}
        </Link>
        <Link className={btn()} to={paths.home}>
          {text.done.top}
        </Link>
      </p>
    </section>
  );
}
