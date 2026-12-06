import "@fontsource-variable/bodoni-moda";
import "@fontsource-variable/inter";
import "@fontsource-variable/noto-sans-jp";
import { Outlet, useMatches } from "react-router";
import { DemoSwitch } from "./components/DemoSwitch";
import { ShopToaster } from "./components/ShopToaster";
import { TooltipProvider } from "./components/ui/tooltip";
import { showsCredit } from "./lib/chrome";
import { OfficeProvider } from "./store/office/OfficeContext";
import { ShopProvider } from "./store/ShopContext";
import "./app.css";
import { Credit } from "./components/Credit";

export default function EcLayout() {
  const credit = showsCredit(useMatches());
  return (
    <div
      data-smooth-scroll
      className="palt-tnum bg-paper font-f text-13 leading-body tracking-2 text-ink antialiased"
    >
      <ShopProvider>
        <OfficeProvider>
          <TooltipProvider>
            <Outlet />
            {credit && <Credit />}
            <DemoSwitch />
            <ShopToaster />
          </TooltipProvider>
        </OfficeProvider>
      </ShopProvider>
    </div>
  );
}
