import { type FormEvent, useState } from "react";
import { Link } from "react-router";
import { wideImage } from "../assets";
import { Img } from "../components/Img";
import { adminPage } from "../content/admin";
import { shop } from "../content/catalog";
import { paths } from "../content/paths";
import { useShop } from "../store/ShopContext";
import { BackIcon } from "./Icons";
import { control, eyebrow, mute, primary, quiet } from "./ui";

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
    <div className="grid min-h-screen grid-cols-login max-md:grid-cols-one">
      <div className="relative overflow-hidden bg-ink max-md:hidden">
        <Img className="absolute inset-0 size-full object-cover" image={wideImage(text.image)} />
        <div className="absolute inset-0 bg-linear-to-t from-veil to-veil-soft" />
        <p className="absolute bottom-10 left-10 -mr-logo font-display text-28 leading-none font-medium tracking-20 text-w opsz-28">
          {shop.name}
        </p>
      </div>
      <div className="grid place-items-center bg-w px-6 py-12">
        <form className="grid w-login gap-5" noValidate onSubmit={submit}>
          <div className="grid gap-2">
            <p className={eyebrow}>{adminPage.brand}</p>
            <h1 className="text-18 font-normal tracking-4">{text.title}</h1>
            <p className={`${mute} leading-cozy`}>{text.lead}</p>
          </div>
          <label className="grid gap-1.5">
            <span className={mute}>{text.id}</span>
            <input
              className={`${control} h-11`}
              type="text"
              autoComplete="username"
              value={id}
              onChange={(event) => setId(event.target.value)}
            />
          </label>
          <label className="grid gap-1.5">
            <span className={mute}>{text.password}</span>
            <input
              className={`${control} h-11`}
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>
          <p className="min-h-4 text-12 text-sale" role="alert">
            {message}
          </p>
          <button type="submit" className={`${primary} h-11 w-full`}>
            {text.submit}
          </button>
          <Link className={`${quiet} justify-self-center`} to={paths.home}>
            <BackIcon className="size-3" />
            {text.back}
          </Link>
        </form>
      </div>
    </div>
  );
}
