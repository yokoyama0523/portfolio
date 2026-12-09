import "@fontsource-variable/inter";
import "@fontsource/shippori-mincho/500.css";
import "@fontsource/shippori-mincho/600.css";
import "@fontsource/zen-kaku-gothic-new/400.css";
import "@fontsource/zen-kaku-gothic-new/500.css";
import "@fontsource/zen-kaku-gothic-new/700.css";
import { Outlet, useMatches } from "react-router";
import "./app.css";
import { Credit } from "./components/Credit";
import { DemoSwitch } from "./components/DemoSwitch";
import { SiteToaster } from "./components/SiteToaster";
import { isAdminPage, pageText } from "./lib/chrome";
import { cn } from "./lib/utils";

const surface = {
  site: "bg-paper palt-tnum text-15 leading-body tracking-4",
  form: "bg-white tnum text-13.5 leading-body tracking-3",
};

export default function CorpLayout() {
  const matches = useMatches();
  const text = pageText(matches);
  const admin = isAdminPage(matches);
  return (
    <>
      <div className={cn("bg-white font-got text-ink antialiased", text && surface[text])}>
        <Outlet />
        {!admin && <Credit />}
      </div>
      {!admin && <SiteToaster />}
      <DemoSwitch />
    </>
  );
}
