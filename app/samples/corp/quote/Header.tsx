import { Link } from "react-router";
import { Logo } from "../components/Logo";
import { company } from "../content/company";
import { paths } from "../content/paths";
import { quote } from "../content/quote";

export function Header() {
  return (
    <header className="flex items-center justify-between border-b border-line bg-white px-gut-sm py-4">
      <Link to={paths.home}>
        <Logo size="sm" />
      </Link>
      <div className="text-12 text-mute max-sm:hidden">
        {quote.telLabel}
        <b className="ml-2 text-16 font-medium text-ink">{company.tel}</b>
      </div>
    </header>
  );
}
