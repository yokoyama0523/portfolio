import { Link } from "react-router";
import { itemPage } from "../../content/item";
import { store } from "../../content/store";
import { logo } from "../../ui";
import { CartButton } from "../CartButton";

export function Header() {
  return (
    <header className="flex items-center justify-between px-gut py-6 text-11.5 tracking-20">
      <Link className={`${logo} text-20`} to={store.paths.home}>
        {store.name}
      </Link>
      <nav aria-label={itemPage.navLabel} className="flex gap-6.5 max-md:hidden">
        {itemPage.nav.map((item) => (
          <Link key={item.href} to={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
      <CartButton />
    </header>
  );
}
