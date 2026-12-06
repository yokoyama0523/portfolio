import "@fontsource-variable/noto-sans-jp";
import "@fontsource-variable/space-grotesk";
import { Outlet, useMatches } from "react-router";
import { CartProvider } from "./cart/CartContext";
import "./app.css";
import { CartToaster } from "./components/CartToaster";
import { Credit } from "./components/Credit";
import { cn } from "./lib/utils";

type Handle = { root?: string };

export default function CoffeeLayout() {
  const page = useMatches().at(-1)?.handle as Handle | undefined;
  return (
    <CartProvider>
      <div className={cn("bg-white tracking-3 text-fg antialiased", page?.root)}>
        <Outlet />
        <Credit />
      </div>
      <CartToaster />
    </CartProvider>
  );
}
