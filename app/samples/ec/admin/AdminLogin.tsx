import { type FormEvent, useState } from "react";
import { Link } from "react-router";
import { adminPage } from "../content/admin";
import { paths } from "../content/paths";
import { useShop } from "../store/ShopContext";
import { alert, btn, control, label, note, softLink } from "../ui";

const text = adminPage.login;

export function AdminLogin() {
  const { admin } = useShop();
  const [id, setId] = useState(text.credentials.id);
  const [password, setPassword] = useState(text.credentials.password);
  const [message, setMessage] = useState("");
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (id.trim() === text.credentials.id && password === text.credentials.password) {
      admin.signIn();
      return;
    }
    setMessage(text.wrong);
  };
  return (
    <div className="grid min-h-screen place-items-center p-5">
      <form className="w-login border border-line bg-w p-8" noValidate onSubmit={submit}>
        <h1 className="mb-1.5 text-16 font-medium">{text.title}</h1>
        <p className={`${note} mb-3.5`}>
          {text.demo.label}
          {text.demo.id}
          <b className="font-medium">{text.credentials.id}</b>
          {text.demo.password}
          <b className="font-medium">{text.credentials.password}</b>
        </p>
        <div className="grid grid-cols-one gap-x-4.5 gap-y-3.5">
          <div>
            <label className={label} htmlFor="aid">
              {text.id}
            </label>
            <input
              className={control}
              type="text"
              id="aid"
              value={id}
              onChange={(event) => setId(event.target.value)}
            />
          </div>
          <div>
            <label className={label} htmlFor="apw">
              {text.password}
            </label>
            <input
              className={control}
              type="password"
              id="apw"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>
          <div className={alert} role="alert">
            {message}
          </div>
          <div>
            <button type="submit" className={`${btn()} w-full`}>
              {text.submit}
            </button>
          </div>
        </div>
        <p className={`${note} mt-3.5`}>
          <Link className={softLink} to={paths.home}>
            {text.back}
          </Link>
        </p>
      </form>
    </div>
  );
}
