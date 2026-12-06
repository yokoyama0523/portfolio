import "@fontsource-variable/noto-serif-jp";
import "@fontsource/zen-kaku-gothic-new/400.css";
import "@fontsource/zen-kaku-gothic-new/500.css";
import "@fontsource/zen-kaku-gothic-new/700.css";
import { Outlet, useMatches } from "react-router";
import "./app.css";
import { Credit } from "./components/Credit";
import { SiteToaster } from "./components/SiteToaster";
import { pageText } from "./lib/chrome";
import { cn } from "./lib/utils";

const textScale = {
  home: "palt-tnum text-13 leading-loose tracking-4",
  form: "tnum text-13.5 leading-body tracking-3",
};

export default function CorpLayout() {
  const text = pageText(useMatches());
  return (
    <>
      <div className={cn("bg-white font-got text-ink antialiased", text && textScale[text])}>
        <Outlet />
        <Credit />
      </div>
      <SiteToaster />
    </>
  );
}
