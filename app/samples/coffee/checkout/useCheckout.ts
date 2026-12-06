import { type FormEvent, useState } from "react";
import { useNavigate } from "react-router";
import { useCart } from "../cart/CartContext";
import { useFields } from "../components/form/useFields";
import { useStepper } from "../components/form/useStepper";
import { checkout } from "../content/checkout";
import { findPlan, type Plan } from "../content/plans";
import { store } from "../content/store";
import {
  isCardNumber,
  isCvc,
  isEmail,
  isExpiry,
  isFilled,
  isPhone,
  isZip,
} from "../lib/validation";

export const STEP = { delivery: 1, payment: 2, confirm: 3, done: 4 } as const;

const { delivery, payment } = checkout;
const SERIAL_MIN = 1000;
const SERIAL_SPAN = 9000;

export function useCheckout(plan: Plan | null) {
  const { step, go } = useStepper();
  const cart = useCart();
  const [method, setMethod] = useState(payment.methods[0].value);
  const [placed, setPlaced] = useState<null | { lines: typeof cart.lines; totals: Totals }>(null);
  const [receipt, setReceipt] = useState("");
  const address = useFields(
    {
      name: "",
      tel: "",
      zip: "",
      pref: "",
      addr: "",
      email: "",
      when: delivery.when.options[0],
      grind: delivery.grind.options[0],
    },
    { name: isFilled, tel: isPhone, zip: isZip, pref: isFilled, addr: isFilled, email: isEmail },
  );
  const card = useFields(
    { cno: "", exp: "", cvc: "" },
    { cno: isCardNumber, exp: isExpiry, cvc: isCvc },
  );

  const navigate = useNavigate();
  const subscribing = plan !== null;
  const fee = payment.methods.find((item) => item.value === method)?.fee ?? 0;
  const subtotal = cart.totals.subtotal + (plan?.price ?? 0);
  const shipping = subscribing && cart.lines.length === 0 ? 0 : cart.totals.shipping;
  const totals = { subtotal, shipping, fee, total: subtotal + shipping + fee };
  const paysByCard = method === payment.card;

  const choosePlan = (id: string) => {
    const next = findPlan(id);
    if (next) navigate(store.paths.subscribe(next.id), { replace: true, preventScrollReset: true });
  };

  const leaveDelivery = () => {
    if (address.validate()) go(STEP.payment);
  };

  const leavePayment = () => {
    if (!paysByCard || card.validate()) go(STEP.confirm);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const stamp = new Date().toISOString().slice(2, 10).replace(/-/g, "");
    const serial = String(Math.floor(Math.random() * SERIAL_SPAN) + SERIAL_MIN);
    setReceipt(`${checkout.done.receiptPrefix}${stamp}-${serial}`);
    setPlaced({ lines: cart.lines, totals });
    cart.clear();
    go(STEP.done);
  };

  return {
    step,
    go,
    cart,
    subscribing,
    plan,
    choosePlan,
    method,
    setMethod,
    paysByCard,
    address,
    card,
    totals,
    canLeaveDelivery: subscribing || cart.lines.length > 0,
    leaveDelivery,
    leavePayment,
    placed,
    receipt,
    submit,
  };
}

type Totals = { subtotal: number; shipping: number; fee: number; total: number };

export type Checkout = ReturnType<typeof useCheckout>;
