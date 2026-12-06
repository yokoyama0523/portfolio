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
          <dt className="border-b border-line py-2.5 text-11 tracking-14 text-fg-2">{label}</dt>
          <dd className="border-b border-line py-2.5 whitespace-pre-line">
            {value}
            {step !== undefined && (
              <Button
                type="button"
                variant="ghost"
                className="ml-2.5 h-auto rounded-none border-b border-line px-1.5 py-px text-11 font-normal text-fg-2 hover:bg-transparent hover:text-fg"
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
    },
  ];
  return (
    <section>
      <CheckoutFieldset legend={text.legend}>
        <SummaryList rows={rows} onEdit={form.go} />
      </CheckoutFieldset>
      <StepNav
        back={{ label: checkout.back, onClick: () => form.go(STEP.payment) }}
        next={{
          label: form.subscribing ? checkout.subscription.submit : checkout.order.submit,
        }}
        submit
      />
    </section>
  );
}
