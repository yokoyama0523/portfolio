import "@fontsource/shippori-mincho/500.css";
import "@fontsource/shippori-mincho/600.css";
import "@fontsource/zen-kaku-gothic-new/400.css";
import "@fontsource/zen-kaku-gothic-new/500.css";
import "@fontsource/zen-kaku-gothic-new/700.css";
import { Outlet, useMatches } from "react-router";
import "./app.css";
import { Credit } from "./components/Credit";
import { DemoSwitch } from "./components/DemoSwitch";
import { showsCredit } from "./lib/chrome";

export default function DentalLayout() {
  const credit = showsCredit(useMatches());
  return (
    <div className="group/root bg-paper font-got text-15 leading-loose font-normal tracking-6 text-ink antialiased break-phrase text-pretty">
      <Outlet />
      {credit && <Credit />}
      <DemoSwitch />
    </div>
  );
}
