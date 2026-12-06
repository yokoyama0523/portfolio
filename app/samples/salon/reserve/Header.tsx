import { Link } from "react-router";
import { reserve } from "../content/reserve";
import { salon } from "../content/salon";

export function Header() {
  return (
    <header className="flex items-center justify-between border-b border-soft-line px-gut-wide py-5">
      <Link
        className="font-en font-stretch-125% font-bold text-18 tracking-n3"
        to={salon.paths.home}
      >
        {salon.mark}
      </Link>
      <div className="text-11 tracking-20 text-mute max-sm:hidden">
        {reserve.telLabel}
        <b className="ml-2 font-normal text-ink">{salon.tel}</b>
      </div>
    </header>
  );
}
