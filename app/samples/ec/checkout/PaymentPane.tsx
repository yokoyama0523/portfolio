import { Choice } from "../components/form/Choice";
import { TextField } from "../components/form/TextField";
import { checkoutPage as text } from "../content/checkout";
import { yen } from "../store/pricing";
import { codFeeFor } from "../store/shipping";
import type { Payment } from "../store/types";
import {
  field as fieldClasses,
  note,
  option,
  optionInput,
  optionNote,
  options,
  optionTitle,
  wide,
} from "../ui";
import { back, fieldset, legend, nav, next } from "./ui";
import { type Checkout, STEP } from "./useCheckout";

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
  const field = (id: "cno" | "cname" | "cexp" | "ccvc", className?: string) => (
    <TextField
      id={id}
      {...text.payment[id]}
      className={className}
      classes={fieldClasses}
      required={text.required}
      invalid={card.isInvalid(id)}
      inputRef={card.register(id)}
      value={card.values[id]}
      onChange={(value) => card.update(id, value)}
    />
  );
  return (
    <section>
      <fieldset className={fieldset}>
        <legend className={legend}>{text.payment.legend}</legend>
        <div className={options}>
          {form.methods.map((method) => (
            <Choice
              className={option}
              inputClassName={optionInput}
              key={method.value}
              type="radio"
              name="pay"
              value={method.value}
              checked={form.pay === method.value}
              disabled={method.value !== "card" && totals.overLimit}
              onChange={() => form.setPay(method.value as Payment)}
            >
              <b className={optionTitle}>{method.title}</b>
              <small className={optionNote}>{noteFor(method.value as Payment)}</small>
            </Choice>
          ))}
        </div>
      </fieldset>
      {form.pay === "card" && (
        <fieldset className={fieldset}>
          <legend className={legend}>{text.payment.cardLegend}</legend>
          <div className="grid grid-cols-card gap-3 max-md:grid-cols-two">
            {field("cno", wide)}
            {field("cname")}
            {field("cexp")}
            {field("ccvc")}
          </div>
          <p className={`${note} mt-2`}>{text.payment.cardNote}</p>
        </fieldset>
      )}
      <div className={nav}>
        <button type="button" className={back} onClick={() => form.go(STEP.delivery)}>
          {text.back}
        </button>
        <button type="button" className={next} onClick={form.next}>
          {text.payment.next}
        </button>
      </div>
    </section>
  );
}
