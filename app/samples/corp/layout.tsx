import "@fontsource-variable/noto-serif-jp";
import "@fontsource/zen-kaku-gothic-new/400.css";
import "@fontsource/zen-kaku-gothic-new/500.css";
import "@fontsource/zen-kaku-gothic-new/700.css";
import { Outlet, useMatches } from "react-router";
import "./app.css";
import { Credit } from "./components/Credit";
import { SiteToaster } from "./components/SiteToaster";
import { cn } from "./lib/utils";

type Handle = { root?: string };

export default function CorpLayout() {
  const page = useMatches().at(-1)?.handle as Handle | undefined;
  return (
    <>
      <div className={cn("bg-white font-got text-ink antialiased", page?.root)}>
        <Outlet />
        <Credit />
      </div>
      <SiteToaster />
    </>
  );
}
