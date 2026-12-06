import { checkout } from "../content/checkout";
import { CheckoutField } from "./CheckoutField";
import { CheckoutFieldset } from "./CheckoutFieldset";
import { CheckoutInput } from "./CheckoutInput";
import { OptionCards } from "./OptionCards";
import { StepNav } from "./StepNav";
import { type Checkout, STEP } from "./useCheckout";

const text = checkout.payment;

const methods = text.methods.map((method) => ({
  value: method.value,
  title: method.value,
  note: method.note,
}));

const cardInputs = [
  { id: "cno", wide: true },
  { id: "exp", wide: false },
  { id: "cvc", wide: false },
] as const;

export function PaymentPane({ form }: { form: Checkout }) {
  const { card } = form;
  return (
    <section>
      <CheckoutFieldset legend={text.legend}>
        <OptionCards
          name="pay"
          label={text.legend}
          options={methods}
          value={form.method}
          onChange={form.setMethod}
        />
        {form.paysByCard && (
          <div className="mt-3">
            <div className="grid grid-cols-two gap-x-4.5 gap-y-3.5 max-sm:grid-cols-one">
              {cardInputs.map(({ id, wide }) => {
                const invalid = card.isInvalid(id);
                return (
                  <CheckoutField
                    key={id}
                    id={id}
                    label={text[id].label}
                    required={checkout.required}
                    error={text[id].error}
                    invalid={invalid}
                    className={wide ? "col-span-full" : undefined}
                  >
                    <CheckoutInput
                      ref={card.register(id)}
                      id={id}
                      name={id}
                      required
                      aria-invalid={invalid}
                      aria-describedby={invalid ? `${id}-error` : undefined}
                      placeholder={text[id].placeholder}
                      value={card.values[id]}
                      onChange={(event) => card.update(id, event.target.value)}
                    />
                  </CheckoutField>
                );
              })}
            </div>
            <p className="mt-2 mb-2.5 text-12 text-fg-2">{text.cardHint}</p>
          </div>
        )}
      </CheckoutFieldset>
      <StepNav
        back={{ label: checkout.back, onClick: () => form.go(STEP.delivery) }}
        next={{ label: text.next, onClick: form.leavePayment }}
      />
    </section>
  );
}
