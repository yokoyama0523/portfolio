import { SelectField } from "~/samples/shared/form/SelectField";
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
  optionNote,
  options,
  optionTitle,
  primary,
  radio,
  selectField,
  wide,
} from "./ui";
import { type Checkout, STEP } from "./useCheckout";

const { wrap, payment } = checkout;

export function ExtrasPane({ form }: { form: Checkout }) {
  const { card, gift } = form;
  const cardField = (id: "cno" | "exp" | "cvc", className?: string) => (
    <TextField
      id={id}
      {...payment[id]}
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
        <legend className={legend}>{wrap.legend}</legend>
        <div className={options}>
          {[wrap.paper, wrap.box].map((choice) => (
            <label key={choice.value} className={option}>
              <input
                className={radio}
                type="radio"
                name="wrap"
                value={choice.value}
                checked={form.wrapping === choice.value}
                onChange={() => form.setWrapping(choice.value)}
              />
              <span>
                <b className={optionTitle}>{choice.title}</b>
                <small className={optionNote}>{choice.note}</small>
              </span>
              <span className="font-min text-15">{choice.price}</span>
            </label>
          ))}
        </div>
        {form.isGift && (
          <div className="mt-3">
            <div className={grid}>
              <SelectField
                id="noshi"
                {...wrap.noshi}
                classes={selectField}
                value={gift.values.noshi}
                onChange={(value) => gift.update("noshi", value)}
              />
              <TextField
                id="naire"
                {...wrap.naire}
                classes={fieldClasses}
                value={gift.values.naire}
                onChange={(value) => gift.update("naire", value)}
              />
              <div className={wide}>
                <label className={fieldClasses.label} htmlFor="message">
                  {wrap.message.label}
                </label>
                <input
                  className={fieldClasses.input}
                  type="text"
                  id="message"
                  name="message"
                  maxLength={wrap.message.maxLength}
                  placeholder={wrap.message.placeholder}
                  value={gift.values.message}
                  onChange={(event) => gift.update("message", event.target.value)}
                />
              </div>
            </div>
          </div>
        )}
      </fieldset>
      <fieldset className={fieldset}>
        <legend className={legend}>{payment.legend}</legend>
        <div className={options}>
          {payment.methods.map((method) => (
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
                <b className={optionTitle}>{method.value}</b>
                <small className={optionNote}>{method.note}</small>
              </span>
              <span />
            </label>
          ))}
        </div>
        {form.paysByCard && (
          <div className="mt-3">
            <div className={grid}>
              {cardField("cno", wide)}
              {cardField("exp")}
              {cardField("cvc")}
            </div>
            <p className={`${hint} mt-2`}>{payment.cardHint}</p>
          </div>
        )}
      </fieldset>
      <div className={nav}>
        <button type="button" className={ghostButton} onClick={() => form.go(STEP.delivery)}>
          {checkout.back}
        </button>
        <button type="button" className={primary} onClick={form.leaveExtras}>
          {payment.next}
        </button>
      </div>
    </section>
  );
}
