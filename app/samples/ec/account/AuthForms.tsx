import { type FormEvent, useState } from "react";
import { TextField } from "~/samples/shared/form/TextField";
import { useFields } from "~/samples/shared/form/useFields";
import { isEmail, isFilled } from "~/samples/shared/validation";
import { accountPage as text } from "../content/account";
import { useShop } from "../store/ShopContext";
import { alert, btn, field, note } from "../ui";
import { useToast } from "../ui/ToastContext";
import { heading } from "./ui";

const form = "grid grid-cols-one gap-x-4.5 gap-y-3.5";
const code = "palt-tnum font-en font-medium";

const hasMinLength = (value: string) => value.length >= text.register.minLength;

function LoginForm({ onDone }: { onDone: () => void }) {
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
      <h2 className={heading}>{text.login.title}</h2>
      <div className="mb-3.5 bg-bg px-3.5 py-3 text-12">
        {text.login.demo.before}
        <code className={code}>{text.login.demoAccount.email}</code>
        {text.login.demo.between}
        <code className={code}>{text.login.demoAccount.password}</code>
      </div>
      <form className={form} noValidate onSubmit={submit}>
        {(["email", "password"] as const).map((id) => (
          <TextField
            key={id}
            id={id === "email" ? "le" : "lp"}
            type={id}
            {...text.login[id]}
            classes={field}
            invalid={fields.isInvalid(id)}
            inputRef={fields.register(id)}
            value={fields.values[id]}
            onChange={(value) => fields.update(id, value)}
          />
        ))}
        <div className={alert} role="alert">
          {message}
        </div>
        <div>
          <button type="submit" className={`${btn()} w-full`}>
            {text.login.submit}
          </button>
        </div>
      </form>
    </section>
  );
}

function RegisterForm({
  onDone,
  emailRef,
}: {
  onDone: () => void;
  emailRef?: (element: HTMLInputElement | null) => void;
}) {
  const { auth } = useShop();
  const toast = useToast();
  const [message, setMessage] = useState("");
  const fields = useFields(
    { name: "", kana: "", email: "", password: "" },
    { name: isFilled, kana: isFilled, email: isEmail, password: hasMinLength },
  );
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!fields.validate()) return;
    const v = fields.values;
    if (!auth.register(v.email.trim(), v.password, v.name.trim(), v.kana.trim())) {
      setMessage(text.register.taken);
      return;
    }
    toast(text.register.done);
    onDone();
  };
  const inputs = [
    { id: "name", dom: "rn", type: "text" },
    { id: "kana", dom: "rk", type: "text" },
    { id: "email", dom: "re", type: "email" },
    { id: "password", dom: "rp", type: "password" },
  ] as const;
  return (
    <section id="register">
      <h2 className={heading}>{text.register.title}</h2>
      <p className={`${note} mb-3`}>{text.register.lead}</p>
      <form className={form} noValidate onSubmit={submit}>
        {inputs.map(({ id, dom, type }) => {
          const register = fields.register(id);
          return (
            <TextField
              key={id}
              id={dom}
              type={type}
              {...text.register[id]}
              classes={field}
              required={text.required}
              invalid={fields.isInvalid(id)}
              inputRef={(element) => {
                register(element);
                if (id === "email") emailRef?.(element);
              }}
              value={fields.values[id]}
              onChange={(value) => fields.update(id, value)}
            />
          );
        })}
        <div className={alert} role="alert">
          {message}
        </div>
        <div>
          <button type="submit" className={`${btn("w")} w-full`}>
            {text.register.submit}
          </button>
        </div>
      </form>
    </section>
  );
}

export function AuthForms({
  onDone,
  emailRef,
}: {
  onDone: () => void;
  emailRef?: (element: HTMLInputElement | null) => void;
}) {
  return (
    <div className="mt-3 grid max-w-auth grid-cols-two gap-lay-wide max-md:grid-cols-one">
      <LoginForm onDone={onDone} />
      <RegisterForm onDone={onDone} emailRef={emailRef} />
    </div>
  );
}
