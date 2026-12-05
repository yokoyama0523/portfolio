import { type FormEvent, useState } from "react";
import { Link } from "react-router";
import { Logo } from "../components/Logo";
import { adminPage } from "../content/admin";
import { clinic } from "../content/clinic";
import { clinicActions } from "./store";
import { btn, inputBase, lead, underline } from "./ui";

const text = adminPage.login;
const label = "mb-1 block text-12 font-medium";
const field = `${inputBase} min-h-11 w-full`;

export function AdminLogin() {
  const [id, setId] = useState(text.credentials.id);
  const [password, setPassword] = useState(text.credentials.password);
  const [message, setMessage] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (id.trim() === text.credentials.id && password === text.credentials.password) {
      clinicActions.signIn();
      return;
    }
    setMessage(text.wrong);
  };

  return (
    <div className="grid min-h-screen place-items-center p-5">
      <form
        className="w-login rounded-md border border-line bg-paper px-8 py-9"
        noValidate
        onSubmit={submit}
      >
        <Logo />
        <h1 className="mt-5 mb-1 font-min text-18 leading-relaxed font-semibold tracking-10">
          {text.title}
        </h1>
        <p className={lead}>{text.lead}</p>
        <p className="mt-4 mb-5 rounded-box bg-mist px-3 py-2 text-12 text-ink-2">{text.demo}</p>
        <div className="mb-3.5">
          <label className={label} htmlFor="adm-id">
            {text.id}
          </label>
          <input
            id="adm-id"
            type="text"
            className={field}
            autoComplete="username"
            value={id}
            onChange={(event) => setId(event.target.value)}
          />
        </div>
        <div className="mb-3.5">
          <label className={label} htmlFor="adm-pw">
            {text.password}
          </label>
          <input
            id="adm-pw"
            type="password"
            className={field}
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>
        <p className="min-h-alert text-12 text-sun" role="alert">
          {message}
        </p>
        <button type="submit" className={`${btn({ size: "min-h-11.5" })} w-full`}>
          {text.submit}
        </button>
        <p className="mt-4 text-13">
          <Link className={underline} to={clinic.paths.home}>
            {text.back}
          </Link>
        </p>
      </form>
    </div>
  );
}
