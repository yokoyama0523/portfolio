import { AgreeCheck } from "../components/form/AgreeCheck";
import { ChoiceGroup } from "../components/form/ChoiceGroup";
import { ChoiceTile } from "../components/form/ChoiceTile";
import { FieldGrid } from "../components/form/FieldGrid";
import { FormField } from "../components/form/FormField";
import { ShopInput } from "../components/form/ShopInput";
import { TextField } from "../components/form/TextField";
import { Note } from "../components/Note";
import { PrefectureField } from "../components/PrefectureField";
import { UnderlineLink } from "../components/UnderlineLink";
import { checkoutPage as text } from "../content/checkout";
import { paths } from "../content/paths";
import { CheckoutSection } from "./CheckoutSection";
import { StepNav } from "./StepNav";
import type { Checkout } from "./useCheckout";

type FieldId = "name" | "kana" | "zip" | "addr1" | "tel" | "email";

const fields: { id: FieldId; type: string; autoComplete: string }[] = [
  { id: "name", type: "text", autoComplete: "name" },
  { id: "kana", type: "text", autoComplete: "off" },
  { id: "zip", type: "text", autoComplete: "postal-code" },
];

export function AddressPane({ form }: { form: Checkout }) {
  const { address, user } = form;
  const field = (id: FieldId, type = "text", autoComplete = "on", wide = false) => (
    <TextField
      key={id}
      id={id}
      type={type}
      autoComplete={autoComplete}
      {...text.address[id]}
      wide={wide}
      required={text.required}
      invalid={address.isInvalid(id)}
      inputRef={address.register(id)}
      value={address.values[id]}
      onChange={(value) => address.update(id, value)}
    />
  );
  return (
    <section>
      <Note className="mb-4">
        {user ? (
          <>
            <b className="font-medium">{user.name}</b>
            {text.loggedIn(user.email)}
          </>
        ) : (
          <>
            {text.guest.before}
            <UnderlineLink to={text.loginNext}>{text.guest.link}</UnderlineLink>
            {text.guest.after}
          </>
        )}
      </Note>
      {user && user.addresses.length > 0 && (
        <CheckoutSection legend={text.saved.legend}>
          <ChoiceGroup value={form.savedChoice} onValueChange={form.setSavedChoice}>
            {user.addresses.map((item, i) => (
              <ChoiceTile
                key={`${item.zip}${item.addr1}`}
                value={String(i)}
                title={
                  <>
                    {item.name}
                    {item.main && text.saved.main}
                  </>
                }
                note={
                  <>
                    〒{item.zip} {item.pref}
                    {item.addr1} {item.addr2}
                    <br />
                    {item.tel}
                  </>
                }
              />
            ))}
            <ChoiceTile value="new" title={text.saved.newAddress} />
          </ChoiceGroup>
        </CheckoutSection>
      )}
      {!form.savedAddress && (
        <CheckoutSection legend={text.address.legend}>
          <FieldGrid>
            {fields.map(({ id, type, autoComplete }) => field(id, type, autoComplete))}
            <PrefectureField
              id="pref"
              {...text.address.pref}
              required={text.required}
              invalid={address.isInvalid("pref")}
              value={address.values.pref}
              onChange={(value) => address.update("pref", value)}
            />
            {field("addr1", "text", "address-line1", true)}
            <FormField id="addr2" label={text.address.addr2.label} wide>
              <ShopInput
                type="text"
                id="addr2"
                autoComplete="address-line2"
                placeholder={text.address.addr2.placeholder}
                value={address.values.addr2}
                onChange={(event) => address.update("addr2", event.target.value)}
              />
            </FormField>
            {field("tel", "tel", "tel")}
            {field("email", "email", "email")}
          </FieldGrid>
          {user && (
            <AgreeCheck id="save-address" checked={form.saveAddress} onChange={form.setSaveAddress}>
              {text.address.save}
            </AgreeCheck>
          )}
        </CheckoutSection>
      )}
      <StepNav
        back={{ label: text.address.backToCart, to: paths.cart }}
        next={text.address.next}
        onNext={form.next}
      />
    </section>
  );
}
