import { Link } from "react-router";
import { reserve } from "../content/reserve";
import { salon } from "../content/salon";
import { wide } from "../ui";

export function Header() {
  return (
    <header className="flex items-center justify-between border-b border-soft-line px-gut-wide py-5">
      <Link className={`${wide} text-18 tracking-n3`} to={salon.paths.home}>
        {salon.mark}
      </Link>
      <div className="text-11 tracking-20 text-mute max-sm:hidden">
        {reserve.telLabel}
        <b className="ml-2 font-normal text-ink">{salon.tel}</b>
      </div>
    </header>
  );
}
