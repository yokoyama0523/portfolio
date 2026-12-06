import { Fragment } from "react";
import { Button } from "../components/ui/button";
import { checkout } from "../content/checkout";
import { yen } from "../content/store";
import { CheckoutFieldset } from "./CheckoutFieldset";
import { StepNav } from "./StepNav";
import { type Checkout, STEP } from "./useCheckout";

const text = checkout.confirm;
const { labels } = text;

type Row = { label: string; value: string; step?: number };

function SummaryList({ rows, onEdit }: { rows: Row[]; onEdit: (step: number) => void }) {
  return (
    <dl className="grid grid-cols-sum border-t border-line">
      {rows.map(({ label, value, step }) => (
        <Fragment key={label}>
          <dt className="border-b border-line py-2.5 text-11 tracking-18 text-sumi-2">{label}</dt>
          <dd className="border-b border-line py-2.5 whitespace-pre-line">
            {value}
            {step !== undefined && (
              <Button
                type="button"
                variant="ghost"
                className="ml-2.5 h-auto rounded-none border-b border-line px-1.5 py-px text-10.5 font-light text-sumi-2 hover:bg-transparent hover:text-sumi"
                aria-label={text.editLabel(label)}
                onClick={() => onEdit(step)}
              >
                {text.edit}
              </Button>
            )}
          </dd>
        </Fragment>
      ))}
    </dl>
  );
}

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
    },
  ];
  return (
    <section>
      <CheckoutFieldset legend={text.legend}>
        <SummaryList rows={rows} onEdit={form.go} />
        <p className="mt-3 mb-2.5 text-11.5 text-sumi-2">{text.hint}</p>
      </CheckoutFieldset>
      <StepNav
        back={{ label: checkout.back, onClick: () => form.go(STEP.extras) }}
        next={{ label: text.submit }}
        submit
      />
    </section>
  );
}
