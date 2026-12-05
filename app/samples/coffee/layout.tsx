import "@fontsource-variable/noto-sans-jp";
import "@fontsource-variable/space-grotesk";
import { Outlet, useMatches } from "react-router";
import { cx } from "~/samples/shared/cx";
import { SampleCredit } from "~/samples/shared/SampleCredit";
import { CartProvider } from "./cart/CartContext";
import "./app.css";

type Handle = { root?: string };

export default function CoffeeLayout() {
  const page = useMatches().at(-1)?.handle as Handle | undefined;
  return (
    <CartProvider>
      <div className={cx("credit-space bg-white tracking-3 text-fg antialiased", page?.root)}>
        <Outlet />
        <SampleCredit />
      </div>
    </CartProvider>
  );
}
