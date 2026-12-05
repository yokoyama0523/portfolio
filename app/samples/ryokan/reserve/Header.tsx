import { Link } from "react-router";
import { inn } from "../content/inn";

export function Header() {
  return (
    <header className="flex items-center justify-between border-b border-line px-gut py-5.5">
      <Link className="font-min text-19 tracking-30" to={inn.paths.home}>
        {inn.name}
      </Link>
      <div className="text-11 tracking-20 text-fg-2 max-md:hidden">
        {inn.telHours}
        <b className="ml-2.5 font-min text-16 font-normal tracking-6 text-fg">{inn.tel}</b>
      </div>
    </header>
  );
}
