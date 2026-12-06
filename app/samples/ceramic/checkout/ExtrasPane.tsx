import { checkout } from "../content/checkout";
import { CheckoutField } from "./CheckoutField";
import { CheckoutFieldset } from "./CheckoutFieldset";
import { CheckoutInput } from "./CheckoutInput";
import { CheckoutSelect } from "./CheckoutSelect";
import { OptionCards } from "./OptionCards";
import { StepNav } from "./StepNav";
import { type Checkout, STEP } from "./useCheckout";

const { wrap, payment } = checkout;

const wrapOptions = [wrap.paper, wrap.box];
const payOptions = payment.methods.map((method) => ({
  value: method.value,
  title: method.value,
  note: method.note,
}));
const cardInputs = [
  { id: "cno", wide: true },
  { id: "exp", wide: false },
  { id: "cvc", wide: false },
] as const;

export function ExtrasPane({ form }: { form: Checkout }) {
  const { card, gift } = form;
  return (
    <section>
      <CheckoutFieldset legend={wrap.legend}>
        <OptionCards
          name="wrap"
          label={wrap.legend}
          options={wrapOptions}
          value={form.wrapping}
          onChange={form.setWrapping}
        />
        {form.isGift && (
          <div className="mt-3 grid grid-cols-two gap-x-4.5 gap-y-3.5 max-sm:grid-cols-one">
            <CheckoutField id="noshi" label={wrap.noshi.label}>
              <CheckoutSelect
                id="noshi"
                options={wrap.noshi.options}
                value={gift.values.noshi}
                onChange={(value) => gift.update("noshi", value)}
              />
            </CheckoutField>
            <CheckoutField id="naire" label={wrap.naire.label}>
              <CheckoutInput
                id="naire"
                name="naire"
                placeholder={wrap.naire.placeholder}
                value={gift.values.naire}
                onChange={(event) => gift.update("naire", event.target.value)}
              />
            </CheckoutField>
            <CheckoutField id="message" label={wrap.message.label} className="col-span-full">
              <CheckoutInput
                id="message"
                name="message"
                maxLength={wrap.message.maxLength}
                placeholder={wrap.message.placeholder}
                value={gift.values.message}
                onChange={(event) => gift.update("message", event.target.value)}
              />
            </CheckoutField>
          </div>
        )}
      </CheckoutFieldset>
      <CheckoutFieldset legend={payment.legend}>
        <OptionCards
          name="pay"
          label={payment.legend}
          options={payOptions}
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
                    label={payment[id].label}
                    required={checkout.required}
                    error={payment[id].error}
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
                      placeholder={payment[id].placeholder}
                      value={card.values[id]}
                      onChange={(event) => card.update(id, event.target.value)}
                    />
                  </CheckoutField>
                );
              })}
            </div>
            <p className="mt-2 mb-2.5 text-11.5 text-sumi-2">{payment.cardHint}</p>
          </div>
        )}
      </CheckoutFieldset>
      <StepNav
        back={{ label: checkout.back, onClick: () => form.go(STEP.delivery) }}
        next={{ label: payment.next, onClick: form.leaveExtras }}
      />
    </section>
  );
}
