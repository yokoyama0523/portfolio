import "@fontsource-variable/noto-sans-jp";
import "@fontsource/shippori-mincho/500.css";
import "@fontsource/shippori-mincho/700.css";
import { Outlet, useMatches } from "react-router";
import "./app.css";
import { Credit } from "./components/Credit";
import { pageText } from "./lib/chrome";
import { cn } from "./lib/utils";

const textScale = {
  home: "palt text-13 leading-prose font-normal",
  form: "text-13.5 leading-loose font-light",
};

export default function HouseLayout() {
  const text = pageText(useMatches());
  return (
    <div
      className={cn("bg-white font-got tracking-4 text-sumi antialiased", text && textScale[text])}
    >
      <Outlet />
      <Credit />
    </div>
  );
}
