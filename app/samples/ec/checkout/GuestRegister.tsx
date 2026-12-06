import { useState } from "react";
import { FieldGrid } from "../components/form/FieldGrid";
import { FormField } from "../components/form/FormField";
import { ShopInput } from "../components/form/ShopInput";
import { Note } from "../components/Note";
import { ShopButton } from "../components/ShopButton";
import { checkoutPage as text } from "../content/checkout";
import { useShop } from "../store/ShopContext";
import type { Order } from "../store/types";
import { DoneBox } from "./DoneBox";
import type { Checkout } from "./useCheckout";

export function GuestRegister({ order, form }: { order: Order; form: Checkout }) {
  const { auth } = useShop();
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [done, setDone] = useState(false);
  const copy = text.done.register;

  const register = () => {
    if (password.length < copy.minLength) {
      setMessage(copy.short);
      return;
    }
    const address = form.currentAddress();
    if (!auth.register(order.email, password, address.name, address.kana)) {
      setMessage(copy.taken);
      return;
    }
    auth.save(order.email, { tel: address.tel, addresses: [{ ...address, main: true }] });
    setMessage(copy.done);
    setDone(true);
  };

  return (
    <DoneBox>
      <b className="font-medium">{copy.title}</b>
      <FieldGrid className="mt-2.5">
        <FormField id="rpw" label={copy.password} wide>
          <ShopInput
            type="password"
            id="rpw"
            autoComplete="new-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </FormField>
      </FieldGrid>
      <ShopButton type="button" size="sm" className="mt-2.5" disabled={done} onClick={register}>
        {copy.button}
      </ShopButton>
      <Note className="mt-1.5" role="status">
        {message}
      </Note>
    </DoneBox>
  );
}
