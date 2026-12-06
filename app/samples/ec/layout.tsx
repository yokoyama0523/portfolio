import "@fontsource-variable/bodoni-moda";
import "@fontsource-variable/inter";
import "@fontsource-variable/noto-sans-jp";
import { Outlet } from "react-router";
import { DemoSwitch } from "./components/DemoSwitch";
import { ShopToaster } from "./components/ShopToaster";
import { TooltipProvider } from "./components/ui/tooltip";
import { OfficeProvider } from "./store/office/OfficeContext";
import { ShopProvider } from "./store/ShopContext";
import "./app.css";
import { Credit } from "./components/Credit";

export default function EcLayout() {
  return (
    <div
      data-smooth-scroll
      className="palt-tnum bg-paper font-f text-13 leading-body tracking-2 text-ink antialiased"
    >
      <ShopProvider>
        <OfficeProvider>
          <TooltipProvider>
            <Outlet />
            <Credit />
            <DemoSwitch />
            <ShopToaster />
          </TooltipProvider>
        </OfficeProvider>
      </ShopProvider>
    </div>
  );
}
