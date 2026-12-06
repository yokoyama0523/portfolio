import "@fontsource/zen-kaku-gothic-antique/300.css";
import "@fontsource/zen-kaku-gothic-antique/400.css";
import "@fontsource/zen-kaku-gothic-antique/500.css";
import "@fontsource/zen-old-mincho/400.css";
import "@fontsource/zen-old-mincho/500.css";
import { Outlet, useMatches } from "react-router";
import { CartProvider } from "./cart/CartContext";
import "./app.css";
import { CartToaster } from "./components/CartToaster";
import { Credit } from "./components/Credit";
import { pageLeading } from "./lib/chrome";
import { cn } from "./lib/utils";

const leading = { prose: "leading-prose", loose: "leading-loose" };

export default function CeramicLayout() {
  const page = pageLeading(useMatches());
  return (
    <CartProvider>
      <div
        className={cn(
          "bg-clay font-got text-13 font-light tracking-6 text-sumi antialiased",
          leading[page],
        )}
      >
        <Outlet />
        <Credit />
      </div>
      <CartToaster />
    </CartProvider>
  );
}
