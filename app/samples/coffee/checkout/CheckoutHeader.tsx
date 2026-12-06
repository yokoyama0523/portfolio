import { Link } from "react-router";
import { checkout } from "../content/checkout";
import { store } from "../content/store";

export function CheckoutHeader() {
  return (
    <header className="flex items-center justify-between border-b border-line px-gut-sm py-5">
      <Link className="font-en text-20 font-semibold" to={store.paths.home}>
        {store.name}
      </Link>
      <small className="text-11.5 text-fg-2">{checkout.secure}</small>
    </header>
  );
}
