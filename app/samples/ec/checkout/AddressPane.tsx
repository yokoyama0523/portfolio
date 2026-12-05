import { Link } from "react-router";
import { TextField } from "~/samples/shared/form/TextField";
import { PrefectureField } from "../components/PrefectureField";
import { checkoutPage as text } from "../content/checkout";
import { paths } from "../content/paths";
import {
  control,
  field as fieldClasses,
  fields as fieldGrid,
  label,
  lineLink,
  note,
  option,
  optionInput,
  optionNote,
  options,
  optionTitle,
  wide,
} from "../ui";
import { agree, agreeInput, back, fieldset, legend, nav, next } from "./ui";
import type { Checkout } from "./useCheckout";

const fields = [
  { id: "name", type: "text" },
  { id: "kana", type: "text" },
  { id: "zip", type: "text" },
] as const;

export function AddressPane({ form }: { form: Checkout }) {
  const { address, user } = form;
  const field = (
    id: "name" | "kana" | "zip" | "addr1" | "tel" | "email",
    type = "text",
    className?: string,
  ) => (
    <TextField
      key={id}
      id={id}
      type={type}
      {...text.address[id]}
      className={className}
      classes={fieldClasses}
      required={text.required}
      invalid={address.isInvalid(id)}
      inputRef={address.register(id)}
      value={address.values[id]}
      onChange={(value) => address.update(id, value)}
    />
  );
  return (
    <section>
      <div className={`${note} mb-4`}>
        {user ? (
          <>
            <b className="font-medium">{user.name}</b>
            {text.loggedIn(user.email)}
          </>
        ) : (
          <>
            {text.guest.before}
            <Link className={lineLink} to={text.loginNext}>
              {text.guest.link}
            </Link>
            {text.guest.after}
          </>
        )}
      </div>
      {user && user.addresses.length > 0 && (
        <fieldset className={fieldset}>
          <legend className={legend}>{text.saved.legend}</legend>
          <div className={options}>
            {user.addresses.map((item, i) => (
              <label key={`${item.zip}${item.addr1}`} className={option}>
                <input
                  className={optionInput}
                  type="radio"
                  name="addr"
                  value={i}
                  checked={form.savedChoice === String(i)}
                  onChange={() => form.setSavedChoice(String(i))}
                />
                <b className={optionTitle}>
                  {item.name}
                  {item.main && text.saved.main}
                </b>
                <small className={optionNote}>
                  〒{item.zip} {item.pref}
                  {item.addr1} {item.addr2}
                  <br />
                  {item.tel}
                </small>
              </label>
            ))}
            <label className={option}>
              <input
                className={optionInput}
                type="radio"
                name="addr"
                value="new"
                checked={form.savedChoice === "new"}
                onChange={() => form.setSavedChoice("new")}
              />
              <b className={optionTitle}>{text.saved.newAddress}</b>
            </label>
          </div>
        </fieldset>
      )}
      {!form.savedAddress && (
        <fieldset className={fieldset}>
          <legend className={legend}>{text.address.legend}</legend>
          <div className={fieldGrid}>
            {fields.map(({ id, type }) => field(id, type))}
            <PrefectureField
              id="pref"
              {...text.address.pref}
              required={text.required}
              invalid={address.isInvalid("pref")}
              value={address.values.pref}
              onChange={(value) => address.update("pref", value)}
            />
            {field("addr1", "text", wide)}
            <div className={wide}>
              <label className={label} htmlFor="addr2">
                {text.address.addr2.label}
              </label>
              <input
                className={control}
                type="text"
                id="addr2"
                placeholder={text.address.addr2.placeholder}
                value={address.values.addr2}
                onChange={(event) => address.update("addr2", event.target.value)}
              />
            </div>
            {field("tel", "tel")}
            {field("email", "email")}
          </div>
          {user && (
            <label className={agree}>
              <input
                className={agreeInput}
                type="checkbox"
                checked={form.saveAddress}
                onChange={(event) => form.setSaveAddress(event.target.checked)}
              />
              {text.address.save}
            </label>
          )}
        </fieldset>
      )}
      <div className={nav}>
        <Link className={back} to={paths.cart}>
          {text.address.backToCart}
        </Link>
        <button type="button" className={next} onClick={form.next}>
          {text.address.next}
        </button>
      </div>
    </section>
  );
}
