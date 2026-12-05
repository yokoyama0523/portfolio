import { Summary } from "~/samples/shared/form/Summary";
import { checkout } from "../content/checkout";
import { yen } from "../content/store";
import { plainButton } from "../ui";
import { fieldset, ghostButton, hint, legend, nav, primary } from "./ui";
import { type Checkout, STEP } from "./useCheckout";

const cell = "border-b border-line py-2.5";
const summary = {
  list: "grid grid-cols-sum border-t border-line",
  term: `${cell} text-11 tracking-18 text-sumi-2`,
  detail: `${cell} whitespace-pre-line`,
  edit: `${plainButton} ml-2.5 border-b border-line text-10.5 text-sumi-2`,
};

const text = checkout.confirm;
const { labels } = text;

export function ConfirmPane({ form }: { form: Checkout }) {
  const { values } = form.address;
  const gift = form.gift.values;
  const or = (value: string) => value || checkout.empty;
  const last4 = form.card.values.cno.replace(/\s/g, "").slice(-4);
  const rows = [
    {
      label: labels.items,
      value: form.cart.lines.map((line) => `${line.name}${text.times}${line.count}`).join("\n"),
      step: STEP.delivery,
    },
    {
      label: labels.address,
      value: `${text.zipMark}${or(values.zip)}　${or(values.pref)} ${or(values.addr)}\n${or(values.name)}　${or(values.tel)}　／　${or(values.when)}`,
      step: STEP.delivery,
    },
    {
      label: labels.wrap,
      value: `${form.wrapping}${form.isGift ? text.giftLine(or(gift.noshi), or(gift.naire), or(gift.message)) : ""}`,
      step: STEP.extras,
    },
    {
      label: labels.payment,
      value: `${form.method}${form.paysByCard ? text.cardEnding(last4) : ""}`,
      step: STEP.extras,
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
        <p className={`${hint} mt-3`}>{text.hint}</p>
      </fieldset>
      <div className={nav}>
        <button type="button" className={ghostButton} onClick={() => form.go(STEP.extras)}>
          {checkout.back}
        </button>
        <button type="submit" className={primary}>
          {text.submit}
        </button>
      </div>
    </section>
  );
}
