import { Link } from "react-router";
import { useCart } from "../../cart/CartContext";
import { home } from "../../content/home";
import { store } from "../../content/store";

export function Header({ onOpenCart }: { onOpenCart: () => void }) {
  const { count } = useCart();
  return (
    <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between px-gut py-4.5 text-12 max-md:px-5 max-md:py-3">
      <Link
        className="font-en text-15 font-bold tracking-2 text-white mix-blend-difference max-md:text-fg max-md:mix-blend-normal"
        to={store.paths.home}
      >
        {store.name}
      </Link>
      <nav aria-label={home.navLabel} className="mr-6 ml-auto flex gap-5.5 max-md:hidden">
        {home.nav.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <button
        type="button"
        className="cursor-pointer rounded-pill border border-fg bg-white px-3.5 py-1.5"
        onClick={onOpenCart}
      >
        {home.cartLabel}
        <b className="ml-1.5 font-bold">{count}</b>
      </button>
    </header>
  );
}
