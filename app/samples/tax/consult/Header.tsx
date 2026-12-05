import { Link } from "react-router";
import { consult } from "../content/consult";
import { office } from "../content/office";

export function Header() {
  return (
    <header className="flex items-center justify-between border-b border-line bg-white px-gut py-4">
      <Link className="font-jp text-14 font-bold tracking-4" to={office.paths.home}>
        {office.name}
      </Link>
      <div className="text-12 text-mute max-sm:hidden">
        {consult.telLabel}
        <b className="ml-2 font-jp text-16 font-normal text-ink">{office.tel}</b>
      </div>
    </header>
  );
}
