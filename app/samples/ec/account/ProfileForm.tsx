import { type FormEvent, useState } from "react";
import { FieldGrid } from "../components/form/FieldGrid";
import { FormField } from "../components/form/FormField";
import { ShopInput } from "../components/form/ShopInput";
import { TextField } from "../components/form/TextField";
import { Note } from "../components/Note";
import { ShopButton } from "../components/ShopButton";
import { accountPage } from "../content/account";
import { useShop } from "../store/ShopContext";
import type { User } from "../store/types";

const text = accountPage.profile;

export function ProfileForm({ user }: { user: User & { email: string } }) {
  const { auth } = useShop();
  const [values, setValues] = useState({
    name: user.name,
    kana: user.kana,
    tel: user.tel,
    password: "",
  });
  const [message, setMessage] = useState("");
  const update = (field: keyof typeof values) => (value: string) =>
    setValues((current) => ({ ...current, [field]: value }));

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const changes: Partial<User> = {
      name: values.name.trim(),
      kana: values.kana.trim(),
      tel: values.tel.trim(),
    };
    if (values.password.length >= text.minLength) changes.pw = values.password;
    auth.save(user.email, changes);
    setMessage(text.saved);
  };

  return (
    <>
      <form noValidate onSubmit={submit}>
        <FieldGrid className="max-w-panel">
          <TextField id="pn" label={text.name} value={values.name} onChange={update("name")} />
          <TextField id="pk" label={text.kana} value={values.kana} onChange={update("kana")} />
          <FormField id="pe" label={text.email}>
            <ShopInput type="email" id="pe" value={user.email} disabled readOnly />
          </FormField>
          <TextField
            id="pt"
            type="tel"
            label={text.tel}
            value={values.tel}
            onChange={update("tel")}
          />
          <TextField
            id="ppw"
            type="password"
            label={text.password}
            wide
            value={values.password}
            onChange={update("password")}
          />
          <div className="col-span-full flex items-center gap-3">
            <ShopButton type="submit" size="sm">
              {text.save}
            </ShopButton>
            <span className="text-12 text-mute" role="status">
              {message}
            </span>
          </div>
        </FieldGrid>
      </form>
      <Note className="mt-6">
        {text.since}
        {user.since}
        {text.restock}
      </Note>
    </>
  );
}
