import { Summary } from "~/samples/shared/form/Summary";
import { checkout } from "../content/checkout";
import { yen } from "../content/store";
import { fieldset, ghostButton, legend, nav, plainButton, primary } from "./ui";
import { type Checkout, STEP } from "./useCheckout";

const text = checkout.confirm;
const { labels } = text;

const cell = "border-b border-line py-2.5";
const summary = {
  list: "grid grid-cols-sum border-t border-line",
  term: `${cell} text-11 tracking-14 text-fg-2`,
  detail: `${cell} whitespace-pre-line`,
  edit: `${plainButton} ml-2.5 border-b border-line text-11 text-fg-2`,
};

export function ConfirmPane({ form }: { form: Checkout }) {
  const { values } = form.address;
  const or = (value: string) => value || checkout.empty;
  const items = [
    ...(form.plan ? [`${form.plan.name}${checkout.subscription.summarySuffix}`] : []),
    ...form.cart.lines.map((line) => `${line.name}${text.times}${line.count}`),
  ].join("\n");
  const last4 = form.card.values.cno.replace(/\s/g, "").slice(-4);
  const rows = [
    { label: labels.items, value: items, step: STEP.delivery },
    {
      label: labels.address,
      value: `${text.zipMark}${or(values.zip)}　${or(values.pref)} ${or(values.addr)}\n${or(values.name)}　${or(values.tel)}`,
      step: STEP.delivery,
    },
    {
      label: labels.delivery,
      value: `${or(values.when)}　／　${or(values.grind)}`,
      step: STEP.delivery,
    },
    {
      label: labels.payment,
      value: `${form.method}${form.paysByCard ? text.cardEnding(last4) : ""}`,
      step: STEP.payment,
    },
    {
      label: labels.total,
      value: `${yen(form.totals.total)}${text.totalNote}`,
      step: STEP.delivery,
    },
  ];
  return (
    <section>
      <fieldset className={fieldset}>
        <legend className={legend}>{text.legend}</legend>
        <Summary rows={rows} editLabel={text.edit} onEdit={form.go} classes={summary} />
      </fieldset>
      <div className={nav}>
        <button type="button" className={ghostButton} onClick={() => form.go(STEP.payment)}>
          {checkout.back}
        </button>
        <button type="submit" className={primary}>
          {form.subscribing ? checkout.subscription.submit : checkout.order.submit}
        </button>
      </div>
    </section>
  );
}
