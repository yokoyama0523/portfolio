import { type FormEvent, useState } from "react";
import { adminPage } from "../content/admin";
import { officeActions } from "../store/office";

const { credentials } = adminPage.login;

export function useLogin() {
  const [id, setId] = useState<string>(credentials.id);
  const [password, setPassword] = useState<string>(credentials.password);
  const [wrong, setWrong] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (id.trim() === credentials.id && password === credentials.password) {
      officeActions.signIn();
      return;
    }
    setWrong(true);
  };
  return { id, setId, password, setPassword, wrong, submit };
}
