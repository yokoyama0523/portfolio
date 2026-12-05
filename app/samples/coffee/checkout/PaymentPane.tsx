import { TextField } from "~/samples/shared/form/TextField";
import { checkout } from "../content/checkout";
import {
  field as fieldClasses,
  fieldset,
  ghostButton,
  grid,
  hint,
  legend,
  nav,
  option,
  options,
  primary,
  radio,
  wide,
} from "./ui";
import { type Checkout, STEP } from "./useCheckout";

const text = checkout.payment;

export function PaymentPane({ form }: { form: Checkout }) {
  const { card } = form;
  const field = (id: "cno" | "exp" | "cvc", className?: string) => (
    <TextField
      id={id}
      {...text[id]}
      className={className}
      classes={fieldClasses}
      required={checkout.required}
      invalid={card.isInvalid(id)}
      inputRef={card.register(id)}
      value={card.values[id]}
      onChange={(value) => card.update(id, value)}
    />
  );
  return (
    <section>
      <fieldset className={fieldset}>
        <legend className={legend}>{text.legend}</legend>
        <div className={options}>
          {text.methods.map((method) => (
            <label key={method.value} className={option}>
              <input
                className={radio}
                type="radio"
                name="pay"
                value={method.value}
                checked={form.method === method.value}
                onChange={() => form.setMethod(method.value)}
              />
              <span>
                <b className="block font-medium">{method.value}</b>
                <small className="text-11.5 text-fg-2">{method.note}</small>
              </span>
              <span />
            </label>
          ))}
        </div>
        {form.paysByCard && (
          <div className="mt-3">
            <div className={grid}>
              {field("cno", wide)}
              {field("exp")}
              {field("cvc")}
            </div>
            <p className={`${hint} mt-2`}>{text.cardHint}</p>
          </div>
        )}
      </fieldset>
      <div className={nav}>
        <button type="button" className={ghostButton} onClick={() => form.go(STEP.delivery)}>
          {checkout.back}
        </button>
        <button type="button" className={primary} onClick={form.leavePayment}>
          {text.next}
        </button>
      </div>
    </section>
  );
}
