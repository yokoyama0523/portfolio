import "@fontsource/zen-kaku-gothic-antique/300.css";
import "@fontsource/zen-kaku-gothic-antique/400.css";
import "@fontsource/zen-kaku-gothic-antique/500.css";
import "@fontsource/zen-old-mincho/400.css";
import "@fontsource/zen-old-mincho/500.css";
import { Outlet, useMatches } from "react-router";
import { CartProvider } from "./cart/CartContext";
import { cx } from "./lib/cx";
import "./app.css";
import { CartToaster } from "./components/CartToaster";
import { Credit } from "./components/Credit";

type Handle = { root?: string };

export default function CeramicLayout() {
  const page = useMatches().at(-1)?.handle as Handle | undefined;
  return (
    <CartProvider>
      <div
        className={cx(
          "bg-clay font-got text-13 font-light tracking-6 text-sumi antialiased",
          page?.root ?? "leading-prose",
        )}
      >
        <Outlet />
        <Credit />
      </div>
      <CartToaster />
    </CartProvider>
  );
}
