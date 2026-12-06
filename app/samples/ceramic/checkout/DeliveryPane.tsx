import { checkout } from "../content/checkout";
import { store } from "../content/store";
import { CheckoutField } from "./CheckoutField";
import { CheckoutFieldset } from "./CheckoutFieldset";
import { CheckoutInput } from "./CheckoutInput";
import { CheckoutSelect } from "./CheckoutSelect";
import { StepNav } from "./StepNav";
import type { Checkout } from "./useCheckout";

const text = checkout.delivery;

const inputs = [
  { id: "name", type: "text", wide: false },
  { id: "tel", type: "tel", wide: false },
  { id: "zip", type: "text", wide: false },
  { id: "addr", type: "text", wide: true },
  { id: "email", type: "email", wide: true },
] as const;

export function DeliveryPane({ form }: { form: Checkout }) {
  const { address } = form;
  const input = ({ id, type, wide }: (typeof inputs)[number]) => {
    const invalid = address.isInvalid(id);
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
          ref={address.register(id)}
          type={type}
          id={id}
          name={id}
          required
          aria-invalid={invalid}
          aria-describedby={invalid ? `${id}-error` : undefined}
          placeholder={text[id].placeholder}
          value={address.values[id]}
          onChange={(event) => address.update(id, event.target.value)}
        />
      </CheckoutField>
    );
  };
  const [name, tel, zip, ...rest] = inputs;
  return (
    <section>
      <CheckoutFieldset legend={text.legend}>
        <div className="grid grid-cols-two gap-x-4.5 gap-y-3.5 max-sm:grid-cols-one">
          {[name, tel, zip].map(input)}
          <CheckoutField
            id="pref"
            label={text.pref.label}
            required={checkout.required}
            invalid={address.isInvalid("pref")}
          >
            <CheckoutSelect
              id="pref"
              options={text.pref.options}
              placeholder={text.pref.placeholder}
              required
              invalid={address.isInvalid("pref")}
              triggerRef={address.register("pref")}
              value={address.values.pref}
              onChange={(value) => address.update("pref", value)}
            />
          </CheckoutField>
          {rest.map(input)}
          <CheckoutField id="when" label={text.when.label}>
            <CheckoutSelect
              id="when"
              options={text.when.options}
              value={address.values.when}
              onChange={(value) => address.update("when", value)}
            />
          </CheckoutField>
        </div>
      </CheckoutFieldset>
      <StepNav
        back={{ label: checkout.backToShop, to: store.paths.home }}
        next={{
          label: text.next,
          disabled: form.cart.lines.length === 0,
          onClick: form.leaveDelivery,
        }}
      />
    </section>
  );
}
