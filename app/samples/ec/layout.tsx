import "@fontsource-variable/bodoni-moda";
import "@fontsource-variable/inter";
import "@fontsource-variable/noto-sans-jp";
import { Outlet } from "react-router";
import { SampleCredit } from "~/samples/shared/SampleCredit";
import { ShopProvider } from "./store/ShopContext";
import { ToastProvider } from "./ui/ToastContext";
import "./app.css";

export default function EcLayout() {
  return (
    <div
      data-smooth-scroll
      className="credit-space palt-tnum bg-paper font-f text-13 leading-body tracking-2 text-ink antialiased"
    >
      <ShopProvider>
        <ToastProvider>
          <Outlet />
          <SampleCredit />
        </ToastProvider>
      </ShopProvider>
    </div>
  );
}
