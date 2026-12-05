import { Choice } from "~/samples/shared/form/Choice";
import { TextField } from "~/samples/shared/form/TextField";
import { checkoutPage as text } from "../content/checkout";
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
  const { card } = form;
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
          {text.payment.methods.map((method) => (
            <Choice
              className={option}
              inputClassName={optionInput}
              key={method.value}
              type="radio"
              name="pay"
              value={method.value}
              checked={form.pay === method.value}
              onChange={() => form.setPay(method.value as Payment)}
            >
              <b className={optionTitle}>{method.title}</b>
              <small className={optionNote}>{method.note}</small>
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
