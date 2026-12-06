import { type FormEvent, useState } from "react";
import { TextField } from "../components/form/TextField";
import { Note } from "../components/Note";
import { ShopButton } from "../components/ShopButton";
import { accountPage as text } from "../content/account";
import { useFields } from "../hooks/useFields";
import { isEmail, isFilled } from "../lib/validation";
import { useShop } from "../store/ShopContext";
import { PanelHeading } from "./PanelHeading";

const code = "palt-tnum font-en font-medium";

export function LoginForm({ onDone }: { onDone: () => void }) {
  const { auth } = useShop();
  const [message, setMessage] = useState("");
  const fields = useFields(
    { email: text.login.initial.email, password: text.login.initial.password },
    { email: isEmail, password: isFilled },
  );
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!fields.validate()) return;
    if (!auth.login(fields.values.email.trim(), fields.values.password)) {
      setMessage(text.login.wrong);
      return;
    }
    onDone();
  };
  return (
    <section>
      <PanelHeading>{text.login.title}</PanelHeading>
      <div className="mb-3.5 bg-bg px-3.5 py-3 text-12">
        {text.login.demo.before}
        <code className={code}>{text.login.demoAccount.email}</code>
        {text.login.demo.between}
        <code className={code}>{text.login.demoAccount.password}</code>
      </div>
      <form className="grid grid-cols-one gap-x-4.5 gap-y-3.5" noValidate onSubmit={submit}>
        {(["email", "password"] as const).map((id) => (
          <TextField
            key={id}
            id={id === "email" ? "le" : "lp"}
            type={id}
            {...text.login[id]}
            invalid={fields.isInvalid(id)}
            inputRef={fields.register(id)}
            value={fields.values[id]}
            onChange={(value) => fields.update(id, value)}
          />
        ))}
        <Note tone="alert" role="alert">
          {message}
        </Note>
        <ShopButton type="submit" block>
          {text.login.submit}
        </ShopButton>
      </form>
    </section>
  );
}
