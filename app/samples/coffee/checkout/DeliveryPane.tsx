import { checkout } from "../content/checkout";
import { perMonth, plans } from "../content/plans";
import { store } from "../content/store";
import { CheckoutField } from "./CheckoutField";
import { CheckoutFieldset } from "./CheckoutFieldset";
import { CheckoutInput } from "./CheckoutInput";
import { CheckoutSelect } from "./CheckoutSelect";
import { OptionCards } from "./OptionCards";
import { StepNav } from "./StepNav";
import type { Checkout } from "./useCheckout";

const text = checkout.delivery;

const planOptions = plans.map((plan) => ({
  value: plan.name,
  title: plan.name,
  note: plan.checkoutNote,
  price: perMonth(plan.price),
}));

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
      {form.subscribing && (
        <CheckoutFieldset legend={checkout.subscription.legend}>
          <OptionCards
            name="plan"
            label={checkout.subscription.legend}
            options={planOptions}
            value={form.plan?.name ?? ""}
            onChange={form.setPlanName}
          />
          <p className="mt-2.5 mb-2.5 text-12 text-fg-2">{checkout.subscription.hint}</p>
        </CheckoutFieldset>
      )}
      <CheckoutFieldset legend={text.legend}>
        <div className="grid grid-cols-two gap-x-4.5 gap-y-3.5 max-sm:grid-cols-one">
          {[name, tel, zip].map(input)}
          <CheckoutField
            id="pref"
            label={text.pref.label}
            required={checkout.required}
            error={text.pref.error}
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
          {(["when", "grind"] as const).map((id) => (
            <CheckoutField key={id} id={id} label={text[id].label}>
              <CheckoutSelect
                id={id}
                options={text[id].options}
                value={address.values[id]}
                onChange={(value) => address.update(id, value)}
              />
            </CheckoutField>
          ))}
        </div>
      </CheckoutFieldset>
      <StepNav
        back={{ label: checkout.backToShop, to: store.paths.home }}
        next={{
          label: text.next,
          disabled: !form.canLeaveDelivery,
          onClick: form.leaveDelivery,
        }}
      />
    </section>
  );
}
