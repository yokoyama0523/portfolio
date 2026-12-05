import "@fontsource/shippori-mincho/500.css";
import "@fontsource/shippori-mincho/600.css";
import "@fontsource/zen-kaku-gothic-new/400.css";
import "@fontsource/zen-kaku-gothic-new/500.css";
import "@fontsource/zen-kaku-gothic-new/700.css";
import { Outlet } from "react-router";
import { SampleCredit } from "~/samples/shared/SampleCredit";
import "./app.css";
import { DemoSwitch } from "./components/DemoSwitch";
import { footer } from "./content/chrome";

export default function DentalLayout() {
  return (
    <div className="credit-space group/root bg-paper font-got text-15 leading-loose font-normal tracking-6 text-ink antialiased break-phrase text-pretty">
      <Outlet />
      <SampleCredit note={footer.note} />
      <DemoSwitch />
    </div>
  );
}
