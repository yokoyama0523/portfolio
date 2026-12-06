import { type FormEvent, useState } from "react";
import { TextField } from "../components/form/TextField";
import { Note } from "../components/Note";
import { ShopButton } from "../components/ShopButton";
import { accountPage as text } from "../content/account";
import { useFields } from "../hooks/useFields";
import { useToast } from "../hooks/useToast";
import { isEmail, isFilled } from "../lib/validation";
import { useShop } from "../store/ShopContext";
import { PanelHeading } from "./PanelHeading";

const hasMinLength = (value: string) => value.length >= text.register.minLength;

const inputs = [
  { id: "name", dom: "rn", type: "text" },
  { id: "kana", dom: "rk", type: "text" },
  { id: "email", dom: "re", type: "email" },
  { id: "password", dom: "rp", type: "password" },
] as const;

type Props = {
  onDone: () => void;
  emailRef?: (element: HTMLInputElement | null) => void;
};

export function RegisterForm({ onDone, emailRef }: Props) {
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
  return (
    <section id="register">
      <PanelHeading>{text.register.title}</PanelHeading>
      <Note className="mb-3">{text.register.lead}</Note>
      <form className="grid grid-cols-one gap-x-4.5 gap-y-3.5" noValidate onSubmit={submit}>
        {inputs.map(({ id, dom, type }) => {
          const register = fields.register(id);
          return (
            <TextField
              key={id}
              id={dom}
              type={type}
              {...text.register[id]}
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
        <Note tone="alert" role="alert">
          {message}
        </Note>
        <ShopButton type="submit" tone="w" block>
          {text.register.submit}
        </ShopButton>
      </form>
    </section>
  );
}
