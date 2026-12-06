import { ChoiceGroup } from "../components/form/ChoiceGroup";
import { ChoiceTile } from "../components/form/ChoiceTile";
import { TextField } from "../components/form/TextField";
import { Note } from "../components/Note";
import { checkoutPage as text } from "../content/checkout";
import { yen } from "../store/pricing";
import { codFeeFor } from "../store/shipping";
import type { Payment } from "../store/types";
import { CheckoutSection } from "./CheckoutSection";
import { StepNav } from "./StepNav";
import { type Checkout, STEP } from "./useCheckout";

type CardField = "cno" | "cname" | "cexp" | "ccvc";

const cardAutoComplete: Record<CardField, string> = {
  cno: "cc-number",
  cname: "cc-name",
  cexp: "cc-exp",
  ccvc: "cc-csc",
};

export function PaymentPane({ form }: { form: Checkout }) {
  const { card, totals, settings } = form;
  const base = totals.sub - totals.discount + totals.ship + totals.gift;
  const codFee = codFeeFor(settings, base);
  const noteFor = (value: Payment) => {
    if (value !== "card" && totals.overLimit) return text.payment.overLimit(yen(settings.payLimit));
    if (value === "cod" && codFee !== null) return text.payment.codNote(yen(codFee));
    if (value === "card") return text.payment.notes.card(settings.brands);
    if (value === "cvs") return text.payment.notes.cvs(settings.cvsDays);
    return text.payment.notes.cod();
  };
  const field = (id: CardField, wide = false) => (
    <TextField
      id={id}
      {...text.payment[id]}
      autoComplete={cardAutoComplete[id]}
      wide={wide}
      required={text.required}
      invalid={card.isInvalid(id)}
      inputRef={card.register(id)}
      value={card.values[id]}
      onChange={(value) => card.update(id, value)}
    />
  );
  return (
    <section>
      <CheckoutSection legend={text.payment.legend}>
        <ChoiceGroup value={form.pay} onValueChange={(value) => form.setPay(value as Payment)}>
          {form.methods.map((method) => (
            <ChoiceTile
              key={method.value}
              value={method.value}
              title={method.title}
              note={noteFor(method.value as Payment)}
              disabled={method.value !== "card" && totals.overLimit}
            />
          ))}
        </ChoiceGroup>
      </CheckoutSection>
      {form.pay === "card" && (
        <CheckoutSection legend={text.payment.cardLegend}>
          <div className="grid grid-cols-card gap-3 max-md:grid-cols-two">
            {field("cno", true)}
            {field("cname")}
            {field("cexp")}
            {field("ccvc")}
          </div>
          <Note className="mt-2">{text.payment.cardNote}</Note>
        </CheckoutSection>
      )}
      <StepNav
        back={{ label: text.back, onClick: () => form.go(STEP.delivery) }}
        next={text.payment.next}
        onNext={form.next}
      />
    </section>
  );
}
