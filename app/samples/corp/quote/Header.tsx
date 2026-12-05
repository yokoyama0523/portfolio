import { Link } from "react-router";
import { company } from "../content/company";
import { quote } from "../content/quote";

export function Header() {
  return (
    <header className="flex items-center justify-between border-b border-line bg-white px-gut-sm py-4">
      <Link className="flex items-center gap-2.5" to={company.paths.home}>
        <span className="border-thick grid size-7 place-items-center border-ink font-min text-14 font-semibold">
          {company.mark}
        </span>
        <b className="font-min text-15 tracking-12">{company.name}</b>
      </Link>
      <div className="text-12 text-mute max-sm:hidden">
        {quote.telLabel}
        <b className="ml-2 text-16 font-medium text-ink">{company.tel}</b>
      </div>
    </header>
  );
}
