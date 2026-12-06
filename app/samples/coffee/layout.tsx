import "@fontsource-variable/noto-sans-jp";
import "@fontsource-variable/space-grotesk";
import { Outlet, useMatches } from "react-router";
import { CartProvider } from "./cart/CartContext";
import "./app.css";
import { CartToaster } from "./components/CartToaster";
import { Credit } from "./components/Credit";
import { pageText } from "./lib/chrome";
import { cn } from "./lib/utils";

const textScale = {
  home: "palt font-jp text-13 leading-loose",
  form: "font-maru text-13.5 leading-body",
};

export default function CoffeeLayout() {
  const text = pageText(useMatches());
  return (
    <CartProvider>
      <div className={cn("bg-white tracking-3 text-fg antialiased", text && textScale[text])}>
        <Outlet />
        <Credit />
      </div>
      <CartToaster />
    </CartProvider>
  );
}
