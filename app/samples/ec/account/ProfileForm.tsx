import { type FormEvent, useState } from "react";
import { TextField } from "~/samples/shared/form/TextField";
import { accountPage } from "../content/account";
import { useShop } from "../store/ShopContext";
import type { User } from "../store/types";
import { btn, control, field, fields, label, note, wide } from "../ui";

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
      <form className={`${fields} max-w-panel`} noValidate onSubmit={submit}>
        <TextField
          id="pn"
          label={text.name}
          value={values.name}
          onChange={update("name")}
          classes={field}
        />
        <TextField
          id="pk"
          label={text.kana}
          value={values.kana}
          onChange={update("kana")}
          classes={field}
        />
        <div>
          <label className={label} htmlFor="pe">
            {text.email}
          </label>
          <input className={control} type="email" id="pe" value={user.email} disabled readOnly />
        </div>
        <TextField
          id="pt"
          type="tel"
          label={text.tel}
          classes={field}
          value={values.tel}
          onChange={update("tel")}
        />
        <TextField
          id="ppw"
          type="password"
          label={text.password}
          className={wide}
          classes={field}
          value={values.password}
          onChange={update("password")}
        />
        <div className={wide}>
          <button type="submit" className={btn("ink", "sm")}>
            {text.save}
          </button>{" "}
          <span className={note}>{message}</span>
        </div>
      </form>
      <p className={`${note} mt-6`}>
        {text.since}
        {user.since}
        {text.restock}
      </p>
    </>
  );
}
