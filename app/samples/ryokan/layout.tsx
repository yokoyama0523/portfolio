import "@fontsource-variable/noto-sans-jp";
import "@fontsource/kaisei-tokumin/400.css";
import "@fontsource/kaisei-tokumin/500.css";
import { Outlet, useMatches } from "react-router";
import "./app.css";
import { Credit } from "./components/Credit";
import { pageText } from "./lib/chrome";
import { cn } from "./lib/utils";

const lineHeight = { home: "leading-airy", form: "leading-loose" };

export default function RyokanLayout() {
  const text = pageText(useMatches());
  return (
    <div
      className={cn(
        "bg-white font-got text-13.5 font-light tracking-6 text-fg antialiased",
        text && lineHeight[text],
      )}
    >
      <Outlet />
      <Credit />
    </div>
  );
}
