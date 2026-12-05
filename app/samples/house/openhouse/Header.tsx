import { Link } from "react-router";
import { builder } from "../content/builder";
import { openhouse } from "../content/openhouse";

export function Header() {
  return (
    <header className="flex items-center justify-between border-b border-line px-gut py-4.5">
      <Link className="font-min text-22 tracking-14" to={builder.paths.home}>
        {builder.name}
      </Link>
      <div className="text-11 tracking-14 text-mute max-sm:hidden">
        {openhouse.telLabel}
        <b className="ml-2 text-15 font-normal text-sumi">{builder.tel}</b>
      </div>
    </header>
  );
}
