import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/noto-sans-jp";
import { Outlet, useMatches } from "react-router";
import "./app.css";
import { Credit } from "./components/Credit";
import { pageText } from "./lib/chrome";
import { cn } from "./lib/utils";

const textScale = {
  home: "palt text-12.5 leading-loose font-normal",
  form: "text-13.5 leading-body font-light",
};

export default function SalonLayout() {
  const text = pageText(useMatches());
  return (
    <div
      className={cn("bg-paper font-jp tracking-4 text-ink antialiased", text && textScale[text])}
    >
      <Outlet />
      <Credit />
    </div>
  );
}
