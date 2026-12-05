import { Link } from "react-router";
import { SelectField } from "~/samples/shared/form/SelectField";
import { TextField } from "~/samples/shared/form/TextField";
import { checkout } from "../content/checkout";
import { perMonth, plans } from "../content/plans";
import { store } from "../content/store";
import {
  control,
  field as fieldClasses,
  fieldset,
  ghost,
  grid,
  hint,
  label,
  legend,
  nav,
  option,
  options,
  primary,
  radio,
  selectField,
  wide,
} from "./ui";
import type { Checkout } from "./useCheckout";

const text = checkout.delivery;

export function DeliveryPane({ form }: { form: Checkout }) {
  const { address } = form;
  const field = (
    id: "name" | "tel" | "zip" | "addr" | "email",
    type = "text",
    className?: string,
  ) => (
    <TextField
      id={id}
      type={type}
      {...text[id]}
      className={className}
      classes={fieldClasses}
      required={checkout.required}
      invalid={address.isInvalid(id)}
      inputRef={address.register(id)}
      value={address.values[id]}
      onChange={(value) => address.update(id, value)}
    />
  );
  return (
    <section>
      {form.subscribing && (
        <fieldset className={fieldset}>
          <legend className={legend}>{checkout.subscription.legend}</legend>
          <div className={options}>
            {plans.map((plan) => (
              <label key={plan.name} className={option}>
                <input
                  className={radio}
                  type="radio"
                  name="plan"
                  value={plan.name}
                  checked={form.plan?.name === plan.name}
                  onChange={() => form.setPlanName(plan.name)}
                />
                <span>
                  <b className="block font-medium">{plan.name}</b>
                  <small className="text-11.5 text-fg-2">{plan.checkoutNote}</small>
                </span>
                <span className="font-en text-16">{perMonth(plan.price)}</span>
              </label>
            ))}
          </div>
          <p className={`${hint} mt-2.5`}>{checkout.subscription.hint}</p>
        </fieldset>
      )}
      <fieldset className={fieldset}>
        <legend className={legend}>{text.legend}</legend>
        <div className={grid}>
          {field("name")}
          {field("tel", "tel")}
          {field("zip")}
          <div>
            <label className={label} htmlFor="pref">
              {text.pref.label}
              <em className={fieldClasses.required}>{checkout.required}</em>
            </label>
            <select
              id="pref"
              name="pref"
              required
              aria-invalid={address.isInvalid("pref")}
              className={control}
              value={address.values.pref}
              onChange={(event) => address.update("pref", event.target.value)}
            >
              <option value="">{text.pref.placeholder}</option>
              {text.pref.options.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </div>
          {field("addr", "text", wide)}
          {field("email", "email", wide)}
          <SelectField
            id="when"
            {...text.when}
            classes={selectField}
            value={address.values.when}
            onChange={(value) => address.update("when", value)}
          />
          <SelectField
            id="grind"
            {...text.grind}
            classes={selectField}
            value={address.values.grind}
            onChange={(value) => address.update("grind", value)}
          />
        </div>
      </fieldset>
      <div className={nav}>
        <Link className={ghost} to={store.paths.home}>
          {checkout.backToShop}
        </Link>
        <button
          type="button"
          className={primary}
          disabled={!form.canLeaveDelivery}
          onClick={form.leaveDelivery}
        >
          {text.next}
        </button>
      </div>
    </section>
  );
}
