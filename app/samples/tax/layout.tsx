import "@fontsource-variable/noto-sans-jp";
import { Outlet, useMatches } from "react-router";
import "./app.css";
import { Credit } from "./components/Credit";
import { pageText } from "./lib/chrome";
import { cn } from "./lib/utils";

const textScale = {
  home: "palt-tnum text-13 leading-loose",
  form: "text-14 leading-body",
};

export default function TaxLayout() {
  const text = pageText(useMatches());
  return (
    <div
      className={cn("bg-white font-jp tracking-2 text-ink antialiased", text && textScale[text])}
    >
      <Outlet />
      <Credit />
    </div>
  );
}
